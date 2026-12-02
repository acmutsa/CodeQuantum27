"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "db";
import { and, eq, sql } from "db/drizzle";
import { getHacker } from "db/functions";
import { userCommonData } from "db/schema";
import { getRsvpSettings } from "@/components/pass/load";
import { RSVP_COPY } from "@/components/pass/content";
import { ROUTES } from "@/components/storybook/routes";
import { authenticatedAction } from "@/lib/safe-action";

// Tri Nguyen: Confirm (going: true) or cancel (going: false) the signed-in hacker's own RSVP. Used by RsvpSheet and RsvpCancel on /pass.
// Every rule is checked here, never only in the UI: registered, RSVPs open, the limit, and no cancelling after check-in.
// Errors are thrown with plain messages; safe-action's handleServerError (lib/safe-action.ts) passes them to the sheet as serverError.
export const setMyRsvp = authenticatedAction
	.schema(z.object({ going: z.boolean() }))
	.action(async ({ parsedInput: { going }, ctx: { userId } }) => {
		const hacker = await getHacker(userId);
		if (!hacker?.hackerData) throw new Error(RSVP_COPY.errorNotRegistered);
		const mine = eq(userCommonData.clerkID, userId);

		if (!going) {
			if (hacker.checkinTimestamp) throw new Error(RSVP_COPY.errorCheckedIn);
			await db.update(userCommonData).set({ isRSVPed: false }).where(mine);
		} else if (!hacker.isRSVPed) {
			const { enabled, limit } = await getRsvpSettings();
			// Tri Nguyen: On a refusal, revalidate first so the sheet and lock card re-render as the closed/full message.
			if (!enabled) {
				revalidatePath(ROUTES.pass, "layout");
				throw new Error(RSVP_COPY.closedTitle);
			}
			// Tri Nguyen: One statement counts and saves, so two hackers can't both take the last spot.
			const result = await db
				.update(userCommonData)
				.set({ isRSVPed: true })
				.where(
					and(
						mine,
						sql`(select count(*) from ${userCommonData} where ${userCommonData.isRSVPed} = 1) < ${limit}`,
					),
				);
			if (result.rowsAffected === 0) {
				revalidatePath(ROUTES.pass, "layout");
				throw new Error(RSVP_COPY.fullTitle);
			}
		}

		revalidatePath(ROUTES.pass, "layout");
		return { going };
	});
