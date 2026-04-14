/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Search, Home, Users, Store, MonitorPlay, 
  ThumbsUp, MessageSquare, Share2, Bell, 
  MessageCircle, Grid, MoreHorizontal,
  Video, Image as ImageIcon, Smile, User
} from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f0f2f5] font-sans text-[#050505]">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 z-50 w-full h-14 bg-white shadow-sm flex items-center justify-between px-4">
        {/* Left: Logo & Search */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-2xl">
            f
          </div>
          <div className="flex items-center bg-gray-100 rounded-full px-3 py-2">
            <Search className="w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search Facebook" 
              className="bg-transparent border-none outline-none ml-2 text-sm hidden md:block w-48"
            />
          </div>
        </div>

        {/* Center: Navigation Icons */}
        <div className="hidden md:flex items-center gap-2 h-full">
          <div className="px-10 h-full flex items-center border-b-4 border-blue-600 text-blue-600 cursor-pointer">
            <Home className="w-6 h-6" />
          </div>
          <div className="px-10 h-full flex items-center text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors my-1">
            <MonitorPlay className="w-6 h-6" />
          </div>
          <div className="px-10 h-full flex items-center text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors my-1">
            <Store className="w-6 h-6" />
          </div>
          <div className="px-10 h-full flex items-center text-gray-500 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors my-1">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Right: Profile & Actions */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300">
            <Grid className="w-5 h-5" />
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300">
            <Bell className="w-5 h-5" />
          </div>
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-300 overflow-hidden">
            <User className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </nav>

      {/* Main Content Layout */}
      <main className="pt-14 flex justify-center w-full max-w-[1600px] mx-auto">
        
        {/* Left Sidebar */}
        <aside className="hidden lg:block w-[360px] p-4 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto">
          <ul className="space-y-2">
            <li className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                <User className="w-5 h-5 text-gray-600" />
              </div>
              John Doe
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
              <Users className="w-8 h-8 text-blue-500" />
              Friends
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
              <Users className="w-8 h-8 text-blue-500" />
              Groups
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
              <Store className="w-8 h-8 text-blue-500" />
              Marketplace
            </li>
            <li className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium">
              <MonitorPlay className="w-8 h-8 text-blue-500" />
              Watch
            </li>
          </ul>
        </aside>

        {/* Center News Feed */}
        <section className="w-full max-w-[680px] p-4 flex flex-col gap-4">
          
          {/* Create Post Box */}
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex gap-2 border-b pb-3">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
                <User className="w-6 h-6 text-gray-600" />
              </div>
              <input 
                type="text" 
                placeholder="What's on your mind, John?" 
                className="bg-gray-100 rounded-full px-4 py-2 w-full outline-none hover:bg-gray-200 cursor-pointer transition-colors"
                readOnly
              />
            </div>
            <div className="flex justify-between pt-3">
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <Video className="w-6 h-6 text-red-500" />
                Live Video
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <ImageIcon className="w-6 h-6 text-green-500" />
                Photo/video
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <Smile className="w-6 h-6 text-yellow-500" />
                Feeling/activity
              </button>
            </div>
          </div>

          {/* Sample Post */}
          <div className="bg-white rounded-xl shadow-sm">
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Jane Smith</h3>
                  <p className="text-xs text-gray-500">2 hours ago · 🌎</p>
                </div>
              </div>
              <button className="w-8 h-8 hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>

            {/* Post Content */}
            <div className="px-4 pb-2 text-sm">
              <p>Just finished building my first HTML and CSS project! It's a static clone of the Facebook homepage. Learning Flexbox and Grid was challenging but so rewarding. 🚀💻 #coding #webdev #beginner</p>
            </div>
            
            {/* Post Image (Placeholder) */}
            <div className="w-full h-80 bg-gray-200 flex items-center justify-center">
              <ImageIcon className="w-16 h-16 text-gray-400" />
            </div>

            {/* Post Stats */}
            <div className="px-4 py-2 flex items-center justify-between text-gray-500 text-sm border-b mx-4">
              <div className="flex items-center gap-1">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                  <ThumbsUp className="w-3 h-3 text-white" />
                </div>
                <span>124</span>
              </div>
              <div className="flex gap-3">
                <span>12 comments</span>
                <span>3 shares</span>
              </div>
            </div>

            {/* Post Actions */}
            <div className="px-4 py-1 flex justify-between">
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <ThumbsUp className="w-5 h-5" />
                Like
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <MessageSquare className="w-5 h-5" />
                Comment
              </button>
              <button className="flex items-center gap-2 hover:bg-gray-100 p-2 rounded-lg flex-1 justify-center text-gray-600 font-medium transition-colors">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
            
            {/* Comment Section */}
            <div className="px-4 pb-4 pt-2 flex gap-2">
               <div className="w-8 h-8 bg-gray-300 rounded-full flex-shrink-0 flex items-center justify-center overflow-hidden">
                  <User className="w-5 h-5 text-gray-600" />
               </div>
               <div className="flex-1 bg-gray-100 rounded-2xl px-3 py-2 flex items-center">
                 <input type="text" placeholder="Write a comment..." className="bg-transparent outline-none w-full text-sm" />
               </div>
            </div>
          </div>

        </section>

        {/* Right Sidebar */}
        <aside className="hidden xl:block w-[360px] p-4 sticky top-14 h-[calc(100vh-56px)] overflow-y-auto">
          <div className="mb-4 border-b pb-4">
            <h3 className="font-semibold text-gray-500 mb-2">Sponsored</h3>
            <div className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer">
              <div className="w-24 h-24 bg-gray-300 rounded-lg flex-shrink-0"></div>
              <div>
                <h4 className="font-medium text-sm">Learn Web Development</h4>
                <p className="text-xs text-gray-500">example.com</p>
              </div>
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-500">Contacts</h3>
              <div className="flex gap-2 text-gray-500">
                <Search className="w-4 h-4 cursor-pointer" />
                <MoreHorizontal className="w-4 h-4 cursor-pointer" />
              </div>
            </div>
            <ul className="space-y-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <li key={i} className="flex items-center gap-3 p-2 hover:bg-gray-200 rounded-lg cursor-pointer font-medium text-sm">
                  <div className="relative">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center overflow-hidden">
                      <User className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  Friend Name {i}
                </li>
              ))}
            </ul>
          </div>
        </aside>

      </main>
    </div>
  );
}
