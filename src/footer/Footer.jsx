export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">


        <div>
          <h2 className="text-xl font-semibold text-white">WildGuardians</h2>
          <p className="text-sm mt-2">
            Protecting wildlife, conserving nature, and inspiring people to join the mission.
          </p>
        </div>

         <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Programs</a></li>
            <li><a href="#" className="hover:text-white">Join Team</a></li>
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>
 
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p>Email: <a href="mailto:Harshpandey21012@gmail.com" className="hover:text-white">Harshpandey21012@gmail.com</a></p>
          <p className="mt-1">Phone: +91 1000000000</p>
          <p className="mt-1">Location: India</p>
        </div>

      </div>

      
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} WildGuardians. All Rights Reserved.
      </div>
    </footer>
  );
}
