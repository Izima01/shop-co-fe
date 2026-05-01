import { CircleUserRound, Search, ShoppingCart } from "lucide-react";

const navLinks = [
  { name: 'Shop', href: '/' },
  { name: 'On Sale', href: '/' },
  { name: 'New Arrivals', href: '/' },
  { name: 'Brands', href: '/' },
]

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const double = numbers.map(num => num * 2);
console.log(double); // Output: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

const Navbar = () => {
  return (
    <header className="container mx-auto py-6 flex justify-between items-center gap-10">
      <h1 className="text-3xl font-bold font-sekuya">SHOP.CO</h1>
      <nav className="space-x-6">
        {
          navLinks.map((link) => (
            <a key={link.name} className="font-serif font-light" href={link.href}>
              {link.name}
            </a>
          ))
        }
      </nav>
      <div className="w-[45%] bg-[#f0f0f0] h-12 rounded-4xl px-4 py-3 flex gap-4">
        <Search className="text-black/50 text-xl" />
        <input type="text" className="w-2/3 placeholder:text-black/40 outline-none" placeholder="Search for products..." />
      </div>
      <div className="flex gap-3.5">
        <ShoppingCart size={24} />
        <CircleUserRound size={24} />
      </div>
    </header>
  )
}

export default Navbar