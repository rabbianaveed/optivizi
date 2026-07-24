/*"use client";

import {Form, Input, Textarea, Button} from "@heroui/react";
import React from "react";

export default function ContactForm() {
  const onSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));

    console.log("FORM VALUES:", data);
    alert("Form Submitted Successfully!");
  };

  return (
    <section className="w-full bg-white flex justify-center items-center pt-32 pb-24">
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-16 px-4">


        <div className="w-full lg:w-1/2 space-y-6">
          <div className="flex items-center gap-2">
            <img src="/Assets/new 22.svg" alt="icon" width={18} height={19} />
            <p className="text-gray-600 text-sm uppercase tracking-wide">Contact</p>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold">
            Let’s <span className="italic font-normal">Design</span> Something Epic Together.
          </h2>
        </div>


        <div className="w-full lg:w-1/2 bg-gray-100 rounded-xl p-8 space-y-6">
          <h2 className="text-4xl font-bold">
            Contact <span className="italic font-normal">Us</span>
          </h2>
          <p className="text-gray-500 -mt-3">Reach out and we'll get back to you in 24 hours.</p>

      
          <Form validationBehavior="native" onSubmit={onSubmit} className="flex flex-col gap-6">

            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1 w-full">
                <label className="font-semibold text-gray-800">Full Name</label>
                <Input
                  isRequired
                  name="fullName"
                  placeholder="Enter your full name"
                  variant="bordered"
                  validate={(value) =>
                    value.length < 3 ? "Name must be at least 3 characters" : null
                  }
                />
              </div>

              <div className="flex flex-col gap-1 w-full">
                <label className="font-semibold text-gray-800">Company</label>
                <Input
                className="w-full"
                  isRequired
                  name="company"
                  placeholder="Enter your company"
                  variant="bordered"
                  validate={(value) =>
                    value.length < 2 ? "Company must be at least 2 characters" : null
                  }
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-gray-800">Phone Number</label>
                <Input
                  isRequired
                  name="phoneNumber"
                  placeholder="Enter your phone number"
                  variant="bordered"
                  validate={(value) =>
                    value.length < 7 ? "Enter a valid phone number" : null
                  }
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-semibold text-gray-800">Email</label>
                <Input
                  isRequired
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  variant="bordered"
                  validate={(value) =>
                    !/\S+@\S+\.\S+/.test(value) ? "Enter a valid email" : null
                  }
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-800">Service</label>
              <Input
                isRequired
                name="service"
                placeholder="Which service are you interested in?"
                variant="bordered"
                validate={(value) =>
                  value.length < 3 ? "Service must be at least 3 characters" : null
                }
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold text-gray-800 ">Message</label>
              <Textarea
                isRequired
                name="message"
                placeholder="Write your message..."
                variant="bordered"
                rows={5}
                validate={(value) =>
                  value.length < 10 ? "Message must be at least 10 characters" : null
                }
              />
            </div>

            <Button
              type="submit"
              className="bg-teal-400 hover:bg-teal-500 text-black font-semibold"
            >
              Send Message
            </Button>
          </Form>

  
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <div className="bg-white p-4 rounded-lg flex-1">
              <p className="font-semibold">Send us an email</p>
              <p className="text-gray-500">info@optivizi.com</p>
            </div>
            <div className="bg-white p-4 rounded-lg flex-1">
              <p className="font-semibold">Send us an email</p>
              <p className="text-gray-500">info@optivizi.com</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
*/
"use client";

import { Form, Input, Textarea, Button } from "@heroui/react";

import React from "react";

export default function ContactSection() {
	const onSubmit = (e) => {
		e.preventDefault();
		const data = Object.fromEntries(new FormData(e.currentTarget));
		console.log("FORM SUBMITTED:", data);
		alert("Message Sent Successfully!");
	};

	return (
		<section className="w-full bg-white flex justify-center items-center  lg:pt-40 sm:pt-32 md:pt-36 pb-16 lg:pb-24">
			<div className="w-full max-w-7xl flex flex-col lg:flex-row justify-center items-start gap-12 lg:gap-20 px-4 sm:px-6 lg:px-8">
				{/* LEFT SIDE */}
				<div className="w-full lg:w-1/2 flex flex-col items-start gap-6">
					<div className="flex items-center gap-2">
						<img src="./new 22.svg" width="18" height="19" alt="Contact Icon" />
						<p className="text-[#565656] text-sm uppercase tracking-wider">Contact</p>
					</div>

					<h2 className="text-5xl md:text-6xl lg:text-[70px] leading-tight">
						<span className="font-semibold text-[#030303]">Let's </span>
						<span className=" font-ivy-journal italic font-normal text-[#030303]">Design </span>
						<span className="font-semibold text-[#030303]">Something Epic </span>
						<span className="font-semibold text-[#030303]">Together.</span>
					</h2>
				</div>

				{/* RIGHT SIDE FORM CARD */}
				<div className="w-full lg:w-1/2 flex p-6 md:p-10 flex-col items-start gap-5 rounded-xl bg-[#F1F1F1]">
					<h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
						<span className="font-semibold text-[#030303]">Contact </span>
						<span className="  font-ivy-journal italic font-normal text-[#030303]">Us</span>
					</h2>

					<p className="text-[#6E6E6E] text-base -mt-2">Reach out and we'll get back to you in the next 24 hours.</p>

					{/* HEROUI FORM */}
					<Form onSubmit={onSubmit} className="w-full flex flex-col gap-5">
						{/* Full Name + Company */}
						<div className="flex flex-col md:flex-row gap-5 w-full">
							<div className="flex flex-col w-full">
								<label className="text-sm font-semibold text-gray-800 pb-2">Full Name</label>
								<Input
									className="w-full"
									classNames={{
										   inputWrapper: "h-14 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
										input: "text-base  !outline-none",
									}}
									isRequired
									name="fullName"
									variant="bordered "
									placeholder="Enter your full name"
									validate={(value) => (value.length < 3 ? "Name must be at least 3 characters" : null)}
								/>
							</div>

							<div className="flex flex-col w-full">
								<label className="text-sm font-semibold text-gray-800 pb-2">Company</label>
								<Input
									className="w-full"
									classNames={{
								
												   inputWrapper: "h-14 p-3 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
										input: "text-base !outline-none",
									
									}}
									isRequired
									name="company"
									variant="bordered"
									placeholder="Enter your company"
									validate={(value) => (value.length < 2 ? "Company must be at least 2 characters" : null)}
								/>
							</div>
						</div>

						{/* Phone + Email */}
						<div className="flex flex-col md:flex-row gap-5 w-full">
							<div className="flex flex-col w-full">
								<label className="text-sm font-semibold text-gray-800 pb-2">Phone Number</label>
								<Input
									className="w-full"
									classNames={{

														   inputWrapper: "h-14 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
										input: "text-base  !outline-none",
									}}
									isRequired
									name="phone"
									variant="bordered"
									placeholder="Enter your phone number"
									validate={(value) => (value.length < 7 ? "Enter a valid phone number" : null)}
								/>
							</div>

							<div className="flex flex-col w-full">
								<label className="text-sm font-semibold text-gray-800 pb-2">Email</label>
								<Input
									className="w-full"
									classNames={{
								
											   inputWrapper: "h-14 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
										input: "text-base  !outline-none",
									}}
									isRequired
									type="email"
									name="email"
									variant="bordered"
									placeholder="Enter your email"
									validate={(value) => (!/\S+@\S+\.\S+/.test(value) ? "Enter a valid email address" : null)}
								/>
							</div>
						</div>

						{/* Service */}
						<div className="flex flex-col w-full">
							<label className="text-sm font-semibold text-gray-800 pb-2">Service</label>
							<Input
								className="w-full"
								classNames={{
										   inputWrapper: "h-14 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
									input: "text-base  !outline-none",
								}}
								isRequired
								name="service"
								variant="bordered"
								placeholder="Enter service you're interested in"
								validate={(value) => (value.length < 3 ? "Service must be at least 3 characters" : null)}
							/>
						</div>

						{/* Message */}
						<div className="flex flex-col w-full">
							<label className="text-sm font-semibold text-gray-800 pb-2">Message</label>
										<Textarea
								className="w-full"
								classNames={{
										   inputWrapper: "h-36 border border-gray-400 rounded-lg focus-within:border-black focus-within:border-[2px] !outline-none",
									input: "text-base  !outline-none ",
								}}
								isRequired
								name="service"
								variant="bordered"
								placeholder="Enter service you're interested in"
								minRows={5}
								validate={(value) => (value.length < 3 ? "Service must be at least 3 characters" : null)}
							/>
						</div>

						{/* Submit Button */}
						<Button type="submit" className="flex w-full md:w-[206px] h-12 justify-between items-center px-5 py-3 rounded-xl bg-teal-400 hover:bg-teal-500 text-black font-semibold">
							Send a message
							<img alt="Arrow" width="20" height="20" src="./getintoucharrow.png" />
						</Button>
					</Form>

					{/* EMAIL BOXES BELOW */}
					<div className="w-full flex flex-col sm:flex-row gap-4 mt-4">
						<div className="flex items-center gap-3 p-3 rounded-lg bg-white flex-1">
							<div className="flex flex-col">
								<span className="text-black text-sm font-semibold">Send us an email</span>
								<span className="text-[#6E6E6E] text-sm">info@optivizi.com</span>
							</div>
						</div>

						<div className="flex items-center gap-3 p-3 rounded-lg bg-white flex-1">
							<div className="flex flex-col">
								<span className="text-black text-sm font-semibold">Send us an email</span>
								<span className="text-[#6E6E6E] text-sm">info@optivizi.com</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
