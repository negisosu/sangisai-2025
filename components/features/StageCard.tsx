import Image from "next/image";
import { Card, CardContent } from "../ui/card";

export function StageCard() {
  return (
    <Card>
      <CardContent>
        <Image
          src={"/stage/stage1.png"}
          alt=""
          width={1000}
          height={1000}
          className="w-full h-auto"
        />
        <Image
          src={"/stage/stage2.png"}
          alt=""
          width={1000}
          height={1000}
          className="w-full h-auto"
        />
      </CardContent>
    </Card>
  );
}
