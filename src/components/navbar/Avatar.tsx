
import Image from "next/image";
import { useState } from "react"

interface AvatarProps{
    mobile?:boolean
}

export default function Avatar({ mobile = false }: AvatarProps) {
    const [open, setOpen] = useState(false);
    return (
      <div className="relative h-10 w-10  cursor-pointer overflow-hidden rounded-full border-2 border-border transition hover:border-[#4FBF8B]">
        <Image
          src="https://www.istockphoto.com/illustrations/profile-avatar-icon"
          alt="User image" fill />


            {/* dropdown  */}

      </div>
    );
}