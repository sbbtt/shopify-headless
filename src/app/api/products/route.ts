import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/shopify";

/**
 * 상품 목록을 가져오는 API Route
 * GET /api/products
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get("limit") || "10", 10);

    const data = await getAllProducts(limit);

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("상품 목록 가져오기 실패:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
}
