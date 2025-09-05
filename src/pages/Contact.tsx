import { useNavigate } from "react-router-dom";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pt-0 bg-gradient-to-br from-[#f3f0e9] to-[#e7f0f0]">
      <div className="container mx-auto px-4 py-8">
        {/* Back Arrow Button */}
        <button
          onClick={() => navigate(-1)} // Navigate to the previous page
          className="absolute top-4 left-4 p-2 rounded-full bg-white shadow-md hover:bg-gray-200 transition-all"
          aria-label="Go Back"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-black"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="max-w-4xl mx-auto">
          {/* Contact Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Contact</h2>
            <a href="mailto:contact@pujaghosh.com" className="text-xl hover:opacity-70">
              contact@pujaghosh.com
            </a>
          </div>

          {/* WhatsApp Community Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Whatsapp Community</h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Line about Whatsapp Community
              why you have to join this,
              what you will get here
            </p>
            <button className="px-8 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors">
              JOIN NOW
            </button>
          </div>

          {/* Receive Updates - Subscription Form */}
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Receive Updates</h2>
            <form
              action="https://gmail.us1.list-manage.com/subscribe/post?u=a73f3607d1b52570f8265d9d5&amp;id=fabfc9050b&amp;f_id=003cc3e1f0"
              method="post"
              target="_blank"
              className="max-w-md mx-auto flex flex-col gap-4"
              noValidate
            >
              <input
                type="email"
                name="EMAIL"
                required
                placeholder="E-mail Address"
                className="w-full p-3 border border-gray-300 rounded-md"
              />
              <p className="text-sm text-gray-600">
                Shopping sprees are now so much easier, with the world's
                top brands at your fingertips. Simply click and go to
                discover the best finds in fashion, electronics, homeware,
                and more!
              </p>
              <button
                type="submit"
                className="px-8 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
