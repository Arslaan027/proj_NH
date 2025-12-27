import { CheckCircle } from "lucide-react";
import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { benefits, successStories } from "../../Services/data";

const Benefits = () => {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Benefits List */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Why Choose Next<span className="text-primary">Hire</span>?
            </h2>
            <p className="text-md text-gray-600 mb-8">
              We're not just another recruiting firm. We're your strategic
              partner in building exceptional teams that drive business success.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Success Stories Slider */}
          <div className="-mx-2 -my-2">
            {" "}
            {/* Negative margin to counter the inner padding */}
            <Slider {...sliderSettings}>
              {successStories.map((story, index) => (
                <div key={index} className="px-2">
                  {" "}
                  {/* Add horizontal spacing */}
                  <motion.div
                    className="bg-white rounded-2xl shadow-md p-10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                      Success Story
                    </h3> */}
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                          {story.initials}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">
                            {story.company}
                          </h4>
                          <p className="text-sm text-gray-600">{story.type}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {story.testimonial}
                      </p>
                      <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary">
                            {story.hires}
                          </div>
                          <div className="text-xs text-gray-600">
                            Hires Made
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary">
                            {story.days}
                          </div>
                          <div className="text-xs text-gray-600">Days Avg.</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-primary">
                            {story.retention}
                          </div>
                          <div className="text-xs text-gray-600">Retention</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
