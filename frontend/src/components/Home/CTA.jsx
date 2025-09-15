import React from "react";
import CTABannerImage from "../../assets/cta-banner-image.jpg";

const CTA = () => {
  return (
    <section className="hidden lg:block">
      <div className="container mx-auto px-4">
        <img
          src={CTABannerImage}
          alt=""
          className="rounded-md overflow-hidden object-cover"
        />
      </div>
    </section>
  );
};

export default CTA;
