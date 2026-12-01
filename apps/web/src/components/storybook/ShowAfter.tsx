"use client";

import { type ReactNode, useEffect, useState } from "react";

// Tri Nguyen: Longest delay setTimeout accepts (about 24.8 days). Further out, the visitor sees it on a later visit instead.
const MAX_TIMEOUT = 2 ** 31 - 1;

type ShowAfterProps = {
	// Tri Nguyen: ISO time with its offset, e.g. "2027-02-20T21:30:00-06:00".
	at: string;
	children: ReactNode;
};

// Tri Nguyen: Renders its children only once `at` has passed, checked in the visitor's browser, and pops them in on time if the page is already open.
// The server and the first render show nothing, so it never flashes in early or mismatches on hydration.
// This only hides UI. The children still ship in the page code, so never use it to keep anything secret.
export default function ShowAfter({ at, children }: ShowAfterProps) {
	const [open, setOpen] = useState(false);

	useEffect(() => {
		const wait = Date.parse(at) - Date.now();
		if (wait > MAX_TIMEOUT) return;
		const id = setTimeout(() => setOpen(true), Math.max(0, wait));
		return () => clearTimeout(id);
	}, [at]);

	return open ? children : null;
}
