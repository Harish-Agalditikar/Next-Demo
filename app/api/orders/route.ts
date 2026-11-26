import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// orders are saved in this json file
const filePath = path.join(process.cwd(), "data", "orders.json");

async function readOrders() {
  try {
    const text = await fs.readFile(filePath, "utf-8");
    return JSON.parse(text);
  } catch {
    return [];
  }
}

export async function GET(request: Request) {
  const user = new URL(request.url).searchParams.get("user");
  const orders = await readOrders();

  return NextResponse.json({ orders: orders.filter((order: { user: string }) => order.user === user) });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.user || !body.address || !body.paymentMethod || !body.items?.length) {
    return NextResponse.json({ error: "Order details are missing" }, { status: 400 });
  }

  const total = body.items.reduce(
    (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
    0
  );

  const order = {
    id: `ORD-${Date.now()}`,
    placedAt: new Date().toISOString(),
    user: body.user,
    address: body.address,
    paymentMethod: body.paymentMethod,
    items: body.items,
    total: Math.round(total * 100) / 100,
  };

  const orders = await readOrders();
  orders.unshift(order);

  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(orders, null, 2));

  return NextResponse.json({ order }, { status: 201 });
}
