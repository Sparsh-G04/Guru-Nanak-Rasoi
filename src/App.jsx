import React, { useState } from 'react'
import { Phone, Utensils, Clock, MapPin, ChevronDown, ChevronUp, Mail } from 'lucide-react'

const App = () => {
  const [expandedCategories, setExpandedCategories] = useState({
    snacks: true,
    rolls: true,
    mainCourse: true,
    roti: true,
    combo: true,
    raita: true,
    rice: true
  })

  const [showDialer, setShowDialer] = useState(false)

  const phoneNumbers = [
    '+919810204027',
    '+919810992233',
    '+919212179797'
  ]

  const contactEmail = 'charanjeetsinghbabbar@gmail.com'

  const menuData = {
    snacks: {
      title: 'Tandoori Snacks',
      color: 'from-red-500 to-orange-500',
      items: [
        { name: 'Malai Chaap', half: 160, full: 260 },
        { name: 'Malai Stuff Chaap', half: 190, full: 280 },
        { name: 'Masala Chaap', half: 150, full: 250 },
        { name: 'Masala Stuff Chaap', half: 180, full: 270 },
        { name: 'Afgani Special Chaap', half: 170, full: 280 },
        { name: 'Pudina Chaap', half: 150, full: 250 },
        { name: 'Achari Chaap', half: 150, full: 250 },
        { name: 'Paneer Malai Tikka 3/5 Pcs.', half: 180, full: 290 },
        { name: 'Paneer Achari Tikka 3/5 Pcs.', half: 170, full: 280 },
        { name: 'Paneer Masala Tikka 3/5 Pcs.', half: 170, full: 280 },
        { name: 'Paneer Pudina Tikka 3/5 Pcs.', half: 170, full: 280 },
        { name: 'Mushroom Tikka Masala', half: 175, full: 280 },
        { name: 'Mushroom Tikka Afghani', half: 190, full: 290 },
        { name: 'Tandoori Masala Momos', half: 120, full: 200 },
        { name: 'Tandoori Afgani Momos', half: 140, full: 230 },
        { name: 'Veg Seekh Kabab', half: 150, full: 250 }
      ]
    },
    rolls: {
      title: 'Tandoori Rolls',
      color: 'from-orange-500 to-yellow-500',
      items: [
        { name: 'Seekh Kabab Roll', half: 160, full: 280 },
        { name: 'Malai Chaap Roll 2/4 Pcs.', half: 170, full: 290 },
        { name: 'Malai Stuff Chaap Roll 2/4 Pcs.', half: 200, full: 290 },
        { name: 'Masala Chaap Roll 2/4 Pcs.', half: 165, full: 280 },
        { name: 'Masala Stuff Chaap Roll 2/4 Pcs.', half: 190, full: 285 },
        { name: 'Afgani Special Chaap Roll 2/4 Pcs.', half: 185, full: 295 },
        { name: 'Pudina Chaap Roll 2/4 Pcs.', half: 160, full: 280 },
        { name: 'Achari Chaap Roll 2/4 Pcs.', half: 160, full: 280 },
        { name: 'Paneer Masala Tikka Roll 2/4 Pcs.', half: 180, full: 290 },
        { name: 'Paneer Malai Tikka Roll 2/4 Pcs.', half: 190, full: 295 },
        { name: 'Paneer Pudina Tikka Roll 2/4 Pcs.', half: 180, full: 290 },
        { name: 'Paneer Achari Tikka Roll 2/4 Pcs.', half: 180, full: 290 },
        { name: 'Mushroom Tikka Masala Roll 4 Pcs.', half: 200, full: 295 },
        { name: 'Mushroom Tikka Afgani Roll 4 Pcs.', half: 210, full: 340 }
      ]
    },
    mainCourse: {
      title: 'Indian Main Course',
      color: 'from-green-500 to-emerald-500',
      items: [
        { name: 'Dal Makhni', half: 140, full: 230 },
        { name: 'Dal Tadka', half: 120, full: 200 },
        { name: 'Dal Handi', half: 145, full: 240 },
        { name: 'Shahi Paneer', half: 160, full: 260 },
        { name: 'Paneer Butter Masala', half: 160, full: 260 },
        { name: 'Paneer Lababdar', half: 160, full: 260 },
        { name: 'Paneer Bhurji', half: 180, full: 330 },
        { name: 'Paneer Do Pyaaza', half: 160, full: 260 },
        { name: 'Matar Paneer', half: 160, full: 260 },
        { name: 'Kadai Paneer', half: 160, full: 260 },
        { name: 'Palak Paneer', half: 160, full: 260 },
        { name: 'Paneer Dhaniya Adraki', half: 160, full: 260 },
        { name: 'Handi Chaap', half: 160, full: 260 },
        { name: 'Handi Paneer', half: 160, full: 260 },
        { name: 'Chana Masala', half: 130, full: 220 },
        { name: 'Mix Veg', half: 150, full: 250 },
        { name: 'Gobhi Masala', half: 160, full: 260 },
        { name: 'Gobhi Matar Masala', half: 160, full: 260 },
        { name: 'Matar Mushroom', half: 160, full: 260 },
        { name: 'Mushroom Masala', half: 160, full: 260 },
        { name: 'Rajma Makhni', half: 130, full: 220 },
        { name: 'Malai Kofta', half: 170, full: 280 },
        { name: 'Aaloo Jeera', half: 120, full: 200 },
        { name: 'Kadai Chaap', half: 160, full: 260 },
        { name: 'Veg Kheema Matar', half: 140, full: 230 },
        { name: 'Nutrela Matar', half: 140, full: 230 },
        { name: 'Palak Mushroom', half: 160, full: 260 },
        { name: 'Aaloo Gobhi', half: 150, full: 230 },
        { name: 'Chaap Lababdar', half: 150, full: 250 },
        { name: 'Chaap Do Payaaza', half: 150, full: 250 },
        { name: 'Tawa Mushroom', half: 160, full: 260 },
        { name: 'Tawa Paneer', half: 160, full: 260 },
        { name: 'Kadi Pakoda', half: 140, full: 230 },
        { name: 'Aaloo Gobhi Matar', half: 160, full: 260 }
      ]
    },
    roti: {
      title: 'Roti & Breads',
      color: 'from-amber-500 to-orange-500',
      items: [
        { name: 'Tandoori Roti', price: 10 },
        { name: 'Tandori Butter Roti', price: 15 },
        { name: 'Rumali Roti', price: 10 },
        { name: 'Missi Roti', price: 35 },
        { name: 'Plain Naan', price: 35 },
        { name: 'Butter Naan', price: 40 },
        { name: 'Gobhi Naan', price: 60 },
        { name: 'Aaloo Naan', price: 50 },
        { name: 'Paneer Naan', price: 70 },
        { name: 'Garlic Naan', price: 50 },
        { name: 'Stuff Naan', price: 60 },
        { name: 'Aaloo Pyaaz Naan', price: 55 },
        { name: 'Lachha Parantha', price: 35 },
        { name: 'Pudina Parantha', price: 35 },
        { name: 'Aaloo Parantha', price: 45 },
        { name: 'Aaloo Pyaaz Parantha', price: 50 },
        { name: 'Gobhi Parantha', price: 55 },
        { name: 'Green Chilli Parantha', price: 40 },
        { name: 'Paneer Parantha', price: 60 },
        { name: 'Spl. Rasoi Stuff Parantha', price: 65 },
        { name: 'Tawa Roti', price: 10 },
        { name: 'Tawa Butter Roti', price: 15 }
      ]
    },
    combo: {
      title: 'Combo Meals',
      color: 'from-purple-500 to-pink-500',
      items: [
        { name: 'Kathi Kabab + 2 Rumali Roti', price: 160 },
        { name: 'Tawa Chap', half: 150, full: 250 }
      ]
    },
    raita: {
      title: 'Raita & Curd',
      color: 'from-blue-400 to-cyan-400',
      items: [
        { name: 'Aaloo Raita', half: 60, full: 110 },
        { name: 'Boondi Raita', half: 60, full: 110 },
        { name: 'Mix Veg Raita', half: 70, full: 130 },
        { name: 'Plain Curd', half: 50, full: 90 }
      ]
    },
    rice: {
      title: 'Rice',
      color: 'from-yellow-400 to-orange-400',
      items: [
        { name: 'Plain Rice', half: 70, full: 100 },
        { name: 'Jeera Rice', half: 80, full: 120 },
        { name: 'Matar Pulao', half: 90, full: 130 },
        { name: 'Kadi Chawal', half: 120, full: 210 },
        { name: 'Rajma Rice', half: 130, full: 220 },
        { name: 'Chole Rice', half: 130, full: 220 },
        { name: 'Palak Mushroom Rice', half: 130, full: 220 },
        { name: 'Palak Paneer Rice', half: 130, full: 220 },
        { name: 'Shahi Paneer Rice', half: 130, full: 220 },
        { name: 'Dal Makhni Rice', half: 130, full: 220 }
      ]
    }
  }

  const toggleCategory = category => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }))
  }

  const handleCallNow = number => {
    window.location.href = `tel:${number}`
  }

  return (
    <div className="min-h-screen bg-amber-50">
      <header className="relative overflow-hidden">
        <img src="/hero.jpg" alt="Dining" className="absolute inset-0 w-full h-full object-cover opacity-40 z-0 pointer-events-none" />
        <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
        <div className="relative z-20 container mx-auto px-4 py-12 text-center text-white">
          <div className="inline-block mb-4">
            <Utensils size={64} className="mx-auto drop-shadow-lg" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-2xl">Guru Nanak Rasoi/Chaap</h1>
          <p className="text-xl md:text-2xl mb-6 text-gray-100 drop-shadow-lg">Authentic Punjabi Style</p>

          <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm md:text-base">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
              <Clock size={18} />
              <span>Open: 10 AM - 11 PM</span>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2">
              <MapPin size={18} />
              <span>Guru Nanak Rasoi/Chaap</span>
            </div>
          </div>

          <button
            onClick={() => setShowDialer(true)}
            className="group relative inline-flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
          >
            <Phone size={24} className="animate-pulse" />
            <div className="text-left">
              <div className="text-sm font-normal text-orange-500">Call to Order</div>
              <div className="text-xl">{phoneNumbers[0].replace('+91','')}</div>
            </div>
          </button>
          
          {/* Dialer modal (open when CTA clicked) */}
          {showDialer && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="absolute inset-0 bg-black opacity-40" onClick={() => setShowDialer(false)}></div>
              <div className="relative bg-white rounded-xl shadow-xl p-6 w-11/12 max-w-md">
                <h4 className="text-xl font-bold mb-3">Call Guru Nanak Rasoi/Chaap</h4>
                <p className="text-sm text-gray-600 mb-4">Choose a number to call:</p>
                <div className="flex flex-col gap-3">
                  {phoneNumbers.map(num => (
                    <button key={num} onClick={() => { handleCallNow(num); setShowDialer(false); }} className="w-full text-left px-4 py-3 rounded-lg bg-orange-100 hover:bg-orange-200">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Phone />
                          <div className="font-semibold">{num.replace('+91','')}</div>
                        </div>
                        <div className="text-sm text-gray-700">Tap to call</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-4 text-right">
                  <button onClick={() => setShowDialer(false)} className="px-4 py-2 text-sm text-gray-700">Cancel</button>
                </div>
              </div>
            </div>
          )}
          
          <div className="mt-4 text-white flex items-center justify-center gap-3">
            <Mail size={18} />
            <a href={`mailto:${contactEmail}`} className="underline font-semibold">{contactEmail}</a>
          </div>
        </div>
      </header>

      {/* Location + map */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden p-6 md:flex md:items-center gap-6">
          <div className="md:w-1/2">
            <h3 className="text-2xl font-bold mb-2">Find Us</h3>
            <p className="text-gray-700 mb-3">M8J7+79H Guru Nanak Chaap, GTB Rd, Pocket B, Block B, Mcd Colony, Dilshad Garden, Delhi, 110095</p>
            <p className="mb-4">Open: 10 AM - 11 PM</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=M8J7%2B79H+Guru+Nanak+Chaap,+GTB+Rd,+Pocket+B,+Block+B,+Mcd+Colony,+Dilshad+Garden,+Ghaziabad,+Delhi,+110095"
              target="_blank"
              rel="noreferrer"
              className="inline-block bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:brightness-95"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="md:w-1/2 mt-4 md:mt-0">
            <iframe
              title="Guru Nanak Rasoi/Chaap Location"
              src="https://www.google.com/maps?q=M8J7%2B79H+Guru+Nanak+Chaap,+GTB+Rd,+Pocket+B,+Block+B,+Mcd+Colony,+Dilshad+Garden,+Ghaziabad,+Delhi,+110095&output=embed"
              width="100%"
              height="220"
              style={{ border: 0 }}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center flex items-center justify-center gap-3">
            <span className="text-5xl">🍽️</span>
            Our Menu
            <span className="text-5xl">🍽️</span>
          </h2>

          {Object.entries(menuData).map(([key, category]) => (
            <div key={key} className="mb-6 bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-[1.02] transition-all duration-300">
              <button
                onClick={() => toggleCategory(key)}
                className={`w-full px-6 py-5 bg-gradient-to-r ${category.color} text-white font-bold text-2xl flex justify-between items-center hover:shadow-lg transition-all duration-300`}
              >
                <span className="flex items-center gap-3">
                  <span className="text-3xl">
                    {key === 'snacks' && '🥘'}
                    {key === 'rolls' && '🌯'}
                    {key === 'mainCourse' && '🍛'}
                    {key === 'roti' && '🫓'}
                    {key === 'combo' && '🍱'}
                    {key === 'raita' && '🥣'}
                    {key === 'rice' && '🍚'}
                  </span>
                  {category.title}
                </span>
                <div className="bg-white bg-opacity-20 p-2 rounded-full">
                  {expandedCategories[key] ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
                </div>
              </button>

              {expandedCategories[key] && (
                <div className="p-6 bg-gradient-to-br from-white to-gray-50">
                  <div className="grid md:grid-cols-2 gap-4">
                    {category.items.map((item, idx) => (
                      <div key={idx} className="bg-white border-2 border-gray-100 rounded-xl p-4 hover:shadow-lg hover:border-orange-200 transition-all duration-300">
                        <h3 className="font-bold text-gray-800 text-lg mb-3">{item.name}</h3>
                        <div className="flex gap-3 flex-wrap items-center">
                          {item.half && (
                            <div className="bg-gradient-to-r from-orange-100 to-red-100 px-4 py-2 rounded-lg">
                              <span className="text-orange-700 font-bold text-sm block">Half</span>
                              <span className="text-orange-600 font-bold text-xl">₹{item.half}</span>
                            </div>
                          )}
                          {item.full && (
                            <div className="bg-gradient-to-r from-green-100 to-emerald-100 px-4 py-2 rounded-lg">
                              <span className="text-green-700 font-bold text-sm block">Full</span>
                              <span className="text-green-600 font-bold text-xl">₹{item.full}</span>
                            </div>
                          )}
                          {item.price && (
                            <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-4 py-2 rounded-lg">
                              <span className="text-purple-600 font-bold text-xl">₹{item.price}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>

      <button
        onClick={() => setShowDialer(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-green-500 to-green-600 text-white p-5 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 z-50 animate-bounce"
      >
        <Phone size={32} />
      </button>

      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Guru Nanak Rasoi/Chaap</h3>
            <p className="text-xl text-gray-300 mb-6">Experience Authentic Indian Flavors</p>
          </div>

          <div className="max-w-2xl mx-auto bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8 text-center shadow-xl mb-8">
            <h4 className="text-2xl font-bold mb-4">📞 Order Now</h4>
            <div className="flex justify-center gap-4 mb-3">
              {phoneNumbers.map(num => (
                <a key={num} href={`tel:${num}`} className="text-2xl font-bold hover:text-yellow-300 transition-colors duration-300 underline">
                  {num.replace('+91','')}
                </a>
              ))}
            </div>
            <p className="mt-2 text-lg">Click a number to call and place your order</p>
            <div className="mt-3">
              <a href={`mailto:${contactEmail}`} className="text-lg text-white underline">{contactEmail}</a>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-center mb-8">
            <div className="bg-white bg-opacity-10 rounded-xl p-6">
              <div className="text-4xl mb-3">💳</div>
              <h4 className="font-bold text-lg mb-2">Cash on Delivery</h4>
              <p className="text-gray-300">Pay when you receive</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-6">
              <div className="text-4xl mb-3">🍽️</div>
              <h4 className="font-bold text-lg mb-2">Fresh Food</h4>
              <p className="text-gray-300">Prepared with care</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-xl p-6">
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="font-bold text-lg mb-2">Fast Delivery</h4>
              <p className="text-gray-300">Hot & fresh to your door</p>
            </div>
          </div>

          <div className="text-center text-gray-400 border-t border-gray-700 pt-6">
            <p>&copy; 2025 Guru Nanak Rasoi/Chaap. All rights reserved.</p>
            <p className="mt-2">M8J7+79H Guru Nanak Chaap, GTB Rd, Pocket B, Block B, Mcd Colony, Dilshad Garden, Delhi, 110095</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
