"use client";

import { Mascot } from "page-mascot";

export default function MascotClient() {
  return (
        <div className="fixed bottom-[-48] right-24 z-[9999] w-[100px] bg-transparent scale-150 origin-bottom-right">         
            <Mascot
                directions="/mascots/fox-riso-directions.webp"
                reactions="/mascots/fox-riso-reactions.webp"
            />
        </div>
  );
}