import React from "react";

const Footer = () => {
    return (
        <div className="py-12 border-t border-zinc-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between ">
                    <div className="mb-6 md:mb-0">
                        <span className="uppercase text-2xl font-bold">The-Ritik</span>
                    </div>
                    <div className="flex space-x-6 mb-6 md:mb-0">
                        <a href="https://twitter.com/RitikKumar45467" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:text-teal-900 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M23.954 4.569c-.885.392-1.83.656-2.825.775 1.014-.611 1.794-1.574 2.163-2.724-.951.564-2.005.974-3.127 1.195-.897-.959-2.178-1.559-3.594-1.559-2.723 0-4.932 2.208-4.932 4.932 0 .39.045.765.127 1.124-4.094-.205-7.725-2.165-10.159-5.144-.424.729-.667 1.577-.667 2.475 0 1.708.87 3.215 2.188 4.096-.807-.026-1.566-.247-2.229-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.317 0-.626-.03-.928-.086.627 1.956 2.444 3.377 4.6 3.419-1.68 1.319-3.809 2.105-6.102 2.105-.396 0-.788-.023-1.175-.068 2.179 1.397 4.768 2.213 7.557 2.213 9.054 0 14-7.496 14-13.986 0-.21 0-.423-.015-.634.961-.689 1.8-1.56 2.46-2.548l-.047-.02z"/>
                            </svg>

                        </a>
                        

                        <a href="https://github.com/Ritikkumar5" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:text-teal-900 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                 <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.757-1.333-1.757-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.834 2.809 1.304 3.495.997.108-.775.418-1.305.762-1.605-2.665-.304-5.466-1.332-5.466-5.931 0-1.311.469-2.381 1.236-3.221-.123-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.51 11.51 0 013.003-.404c1.018.005 2.042.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.242 2.874.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.61-2.803 5.625-5.475 5.922.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                            </svg>

                        </a>
                        <a href="https://www.linkedin.com/in/ritik-kumar8299" target="_blank" rel="noopener noreferrer" className="text-teal-800 hover:text-teal-900 transition">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 0H5C2.24 0 0 2.24 0 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5V5c0-2.76-2.24-5-5-5zM7.12 20H3.56V9h3.56v11zM5.34 7.57c-1.14 0-2.06-.93-2.06-2.07 0-1.13.92-2.06 2.06-2.06s2.07.93 2.07 2.06c0 1.14-.93 2.07-2.07 2.07zM20.44 20h-3.55v-5.6c0-1.34-.03-3.07-1.87-3.07-1.87 0-2.15 1.46-2.15 2.97V20h-3.56V9h3.42v1.5h.05c.48-.9 1.66-1.86 3.42-1.86 3.66 0 4.34 2.41 4.34 5.55V20z"/>
                            </svg>
                        </a>    
                    </div>
                    <div className="text-zinc-900 text-sm">
                        @2025 The-Ritik Developer. All rights reserved.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
