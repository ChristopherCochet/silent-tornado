import { NextResponse } from "next/server";

export async function POST(request: Request) {
	const res = await fetch(`${process.env.BACKEND_URL_SERVER_SIDE}/question`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
		},
		body: JSON.stringify(await request.json()),
		credentials: "include",
	});
	const question = await res.json();

	return NextResponse.json({ question });
}
