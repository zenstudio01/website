import { Mail, Phone, MapPin } from "lucide-react";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";

export default function Footer(){

return(

<footer className="bg-gray-950 text-white mt-2">

<div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-10">

<div>

<h2 className="text-3xl font-bold">

<span className="text-green-500">ZEN</span>

STUDIO

<span className="text-red-500">BUILD</span>

</h2>

<p className="mt-4 text-gray-400">

Building Kenya through innovative technology for construction, property management and employment.

</p>

</div>

<div>

<h3 className="font-semibold mb-5">

Products

</h3>

<ul className="space-y-3 text-gray-400">

<li>UNIT</li>

<li>KASKAZI</li>

</ul>

</div>

<div>

<h3 className="font-semibold mb-5">

Company

</h3>

<ul className="space-y-3 text-gray-400">

<li>About</li>

<li>Services</li>

<li>Careers</li>

<li>Contact</li>

</ul>

</div>

<div>

<h3 className="font-semibold mb-5">

Contact

</h3>

<div className="space-y-4 text-gray-400">

<div className="flex gap-2">

<Phone size={18}/>

+254 XXX XXX XXX

</div>

<div className="flex gap-2">

<Mail size={18}/>

info@zenstudiobuild.com

</div>

<div className="flex gap-2">

<MapPin size={18}/>

Kenya

</div>

<div className="flex gap-4 mt-5">
  <FaFacebook className="text-xl hover:text-green-500 cursor-pointer transition" />
  <FaInstagram className="text-xl hover:text-green-500 cursor-pointer transition" />
  <FaLinkedin className="text-xl hover:text-green-500 cursor-pointer transition" />
  <FaXTwitter className="text-xl hover:text-green-500 cursor-pointer transition" />
</div>

</div>

</div>

</div>

<div className="border-t border-gray-800">

<div className="max-w-7xl mx-auto py-6 px-6 flex justify-between">

<p className="text-gray-500">

© 2026 Zen Studio Build. All Rights Reserved.

</p>

<p className="text-gray-500">

Building Kenya Through Technology.

</p>

</div>

</div>

</footer>

)

}