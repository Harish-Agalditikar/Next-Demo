import { NextResponse } from "next/server";

// check the pincode with india post api, tells if delivery is possible
export async function GET(_request: Request, { params }: { params: Promise<{ pin: string }> }) {
  const { pin } = await params;

  if (!/^\d{6}$/.test(pin)) {
    return NextResponse.json({ error: "Enter a valid 6 digit pincode" }, { status: 400 });
  }

  try {
    const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
    const [result] = await response.json();

    if (result.Status !== "Success") {
      return NextResponse.json({ error: "We could not find this pincode" }, { status: 404 });
    }

    const offices = result.PostOffice;
    const canDeliver = offices.some((office: { DeliveryStatus: string }) => office.DeliveryStatus === "Delivery");

    return NextResponse.json({
      place: `${offices[0].District}, ${offices[0].State}`,
      deliveryAvailable: canDeliver,
    });
  } catch {
    return NextResponse.json({ error: "Pincode service is not available right now" }, { status: 502 });
  }
}
