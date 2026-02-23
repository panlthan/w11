import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");

    const tags = await prisma.tag.findMany({
      where: search
        ? {
            tag_name: {
              contains: search,
            },
          }
        : {},
    });

    return NextResponse.json(tags);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch tags", detail: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const tag = await prisma.tag.create({
      data: {
        tag_name: body.tag_name,
      },
    });

    return NextResponse.json(tag, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to create tag", detail: String(err) },
      { status: 500 }
    );
  }
}