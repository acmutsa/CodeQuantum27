import Link from "next/link";
import type { ReactNode } from "react";
import { type Href, isExternal } from "./routes";

type SmartLinkProps = {
	href: Href;
	children: ReactNode;
	className?: string;
	ariaLabel?: string;
	ariaCurrent?: "page";
};

// Tri Nguyen: One link component for the storybook pages.
// Internal routes use next/link, outside links open in a new tab with noopener so the new page cannot control this one,
// and a null href renders a "coming soon" placeholder that cannot be clicked (used by the Mentor, Judges, and Volunteer clouds until their pages exist).
export default function SmartLink({
	href,
	children,
	className,
	ariaLabel,
	ariaCurrent,
}: SmartLinkProps) {
	if (href === null) {
		return (
			// Tri Nguyen: Focusable with role="link" so keyboard and screen reader users still find it and hear that it is disabled.
			<span
				role="link"
				tabIndex={0}
				aria-disabled="true"
				aria-label={
					ariaLabel ? `${ariaLabel} (coming soon)` : undefined
				}
				title="Coming soon"
				className={className}
			>
				{children}
			</span>
		);
	}

	// Email links open the mail app in place: a new tab would be left blank in some browsers.
	if (href.startsWith("mailto:")) {
		return (
			<a href={href} aria-label={ariaLabel} className={className}>
				{children}
			</a>
		);
	}

	if (isExternal(href)) {
		return (
			<a
				href={href}
				target="_blank"
				rel="noopener noreferrer"
				aria-label={ariaLabel}
				className={className}
			>
				{children}
			</a>
		);
	}

	return (
		<Link
			href={href}
			aria-label={ariaLabel}
			aria-current={ariaCurrent}
			className={className}
		>
			{children}
		</Link>
	);
}
