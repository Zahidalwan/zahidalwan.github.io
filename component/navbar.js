export default function Navbar() {
  return (
    <nav className="flex items-center m-3 p-3 justify-between border-b-4 border-green-700">
      <img src="logo al-irsyad 1.png" alt="" />

      <div className="flex m-3 p-3 gap-6 ">
        <p className="text-green-700 text-bold cursor-pointer">HOME</p>
        <p className="text-green-700 text-bold cursor-pointer">PSB ONLINE</p>
        <p className="text-green-700 text-bold cursor-pointer">ABOUT US</p>
        <p className="text-green-700 text-bold cursor-pointer">CONTACT</p>
      </div>
    </nav>
  );
}
