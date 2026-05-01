import React from 'react'

export default function About() {
  return (
      <div className="py-16 bg-white">
          <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
              <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                  <div className="flex  justify-center md:5/12 lg:w-5/12">
                      <img
                          src="https://tse3.mm.bing.net/th?id=OIP.FIiSR_jVZdgS4wbE6G776wHaE8&pid=Api&P=0&h=180"
                          alt="image"
                      />
                  </div>
                  <div className="md:7/12 lg:w-6/12">
                      <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
                          React development is carried out by passionate developers
                      </h2>
                      <p className="mt-6 text-gray-600">
                          React.js is a popular JavaScript library developed by Facebook for building user interfaces, especially single-page applications where fast performance and seamless interactivity are crucial. It allows developers to create reusable UI components, making code more organized and easier to maintain. React uses a virtual DOM (Document Object Model) to improve application performance by updating only the parts of the UI that change, rather than reloading the entire page. Its component-based architecture encourages modular programming and helps manage complex interfaces with dynamic data. React is widely used in modern web development due to its efficiency, scalability, and strong community support.
                      </p>

                  </div>
              </div>
          </div>
      </div>
  );
}