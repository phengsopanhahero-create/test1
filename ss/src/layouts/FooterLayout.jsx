import React from 'react';
import { Link } from 'react-router';
import { Image } from '../components/Image';

export default function FooterLayout() {
    return (
        <footer className="bg-[#f8f9ff] text-gray-800 px-10 py-12 relative overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                {/* Khmer Block */}
                <div className="bg-[#FFB923] text-white rounded-2xl p-6 text-sm leading-relaxed font-semibold koulen-regular">
                    <Link to='/' onClick={() => updateTitle('ស៊ាម ផេង ចុងភៅរស្មីប៉ោយប៉ែត')} className='flex items-center gap-4 text-lg font-bold'>
                        <Image className={`w-10 h-10 border-1 border-red-200 rounded-full`} src='/logo/chef_logo_head.png' w='100' h='100' />
                        <div className="flex flex-col items-center">
                            <p>ស៊ាម ផេង<br />ចុងភៅរស្មីប៉ោយប៉ែត</p>
                        </div>
                    </Link>
                    <p className="mt-4">
                        <span className="text-white font-bold">Everyday:</span> 24/7
                    </p>
                    <p className="underline mt-2 text-white">As possible</p>
                </div>

                {/* Menu */}
                <div className='oswald-text'>
                    <h3 className="font-bold text-xl mb-2">Menu <div className="h-1 w-6 bg-yellow-400 mt-1" /></h3>
                    <ul className="space-y-2 mt-3 text-sm">
                        <li>› Steaks</li>
                        <li>› Burgers</li>
                        <li>› Coctails</li>
                        <li>› Bar B Q</li>
                        <li>› Desserts</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className='oswald-text'>
                    <h3 className="font-bold text-xl mb-2">Newsletter <div className="h-1 w-6 bg-yellow-400 mt-1" /></h3>
                    <p className="text-sm mt-3 mb-4">Get recent news and updates.</p>
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full p-3 rounded-md border border-gray-300 mb-4"
                    />
                    <button className="bg-yellow-400 text-white font-bold px-6 py-2 rounded-md shadow-lg hover:bg-yellow-500 transition">
                        Subscribe
                    </button>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="mt-16 border-t border-yellow-400 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-700 oswald-text">
                <p className='text-yellow-600'>© {new Date().getFullYear()} <span className="text-yellow-600 font-semibold">@Siem Pheng</span></p>
                <div className="flex gap-6 mt-4 md:mt-0 font-semibold">
                    <a href="#" className="hover:underline">Facebook</a>
                </div>
            </div>
        </footer>
    );
}
