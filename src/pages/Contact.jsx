
import toast from 'react-hot-toast'
import React, { useState } from 'react'

const Contact = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

  const handleSubmit = (e) => {
  e.preventDefault()

  if (
    !formData.name.trim() ||
    !formData.email.trim() ||
    !formData.subject.trim() ||
    !formData.message.trim()
  ) {
    toast.error("Please fill all fields")
    return
  }

  toast.success("Message submitted successfully!")

  setFormData({
    name: "",
    email: "",
    subject: "",
    message: ""
  })
}






    return (
        <main className="bg-brand-cream text-[#252525]">

            {/* Hero Section */}
            <section className="bg-[#17243A] text-white py-20 px-5 text-center">

                <p className="text-[#C6A77B] uppercase tracking-[4px] text-sm mb-4">
                    Get In Touch
                </p>

                <h1 className="text-4xl md:text-6xl font-serif mb-6">
                    Contact Us
                </h1>

                <p className="max-w-xl mx-auto text-gray-300 leading-7">
                    Have a question or need assistance?
                    We'd love to hear from you.
                </p>

            </section>


            {/* Contact Information */}
            <section className="max-w-7xl mx-auto px-5 py-16">

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                    <div className="bg-white p-8 text-center shadow-sm">
                        <h3 className="text-xl font-serif text-brand-navy mb-3">
                            Email Us
                        </h3>
                        <p className="text-gray-500 text-sm">
                            webnitin39@velora.com
                        </p>
                    </div>

                    <div className="bg-white p-8 text-center shadow-sm">
                        <h3 className="text-xl font-serif text-brand-navy mb-3">
                            Call Us
                        </h3>
                        <p className="text-gray-500 text-sm">
                            +91 79990 04303
                        </p>
                    </div>

                    <div className="bg-white p-8 text-center shadow-sm">
                        <h3 className="text-xl font-serif text-brand-navy mb-3">
                            Working Hours
                        </h3>
                        <p className="text-gray-500 text-sm">
                            Monday – Saturday
                        </p>
                        <p className="text-gray-500 text-sm mt-1">
                            10:00 AM – 6:00 PM
                        </p>
                    </div>

                </div>

            </section>


            {/* Contact Form Section */}
            <section className="max-w-7xl mx-auto px-5 pb-20">

                <div className="grid md:grid-cols-2 gap-12 items-start">

                    {/* Left Content */}
                    <div>
                        <p className="text-[#C6A77B] uppercase tracking-widest text-sm mb-3">
                            Contact VELORA
                        </p>

                        <h2 className="text-3xl md:text-4xl font-serif text-brand-navy mb-6">
                            Let's Start a Conversation
                        </h2>

                        <p className="text-gray-600 leading-8">
                            Whether you have a question about our products,
                            your order, or anything else, our team is ready
                            to help you.
                        </p>
                    </div>


                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white p-6 md:p-10 shadow-sm space-y-5"
                    >


                        <div>
                            <label className="block text-sm mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Enter your name"
                                className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#C6A77B]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Enter your email"
                                className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#C6A77B]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Subject
                            </label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                placeholder="Enter subject"
                                className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#C6A77B]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm mb-2">
                                Message
                            </label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                placeholder="Write your message..."
                                className="w-full border border-gray-200 px-4 py-3 outline-none focus:border-[#C6A77B] resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#17243A] text-white py-3 hover:bg-[#C6A77B] transition"
                        >
                            Send Message
                        </button>

                    </form>

                </div>

            </section>


        </main>
    )
}

export default Contact
