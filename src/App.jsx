import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

function BasicSlider() {
  return (
    <div style={{ width: "600px", margin: "40px auto" }}>
      <Swiper slidesPerView={1} spaceBetween={20} loop={true}>
        <SwiperSlide>
          <div style={slideStyle}>Slide 1</div>
        </SwiperSlide>

        <SwiperSlide>
          <div style={slideStyle}>Slide 2</div>
        </SwiperSlide>

        <SwiperSlide>
          <div style={slideStyle}>Slide 3</div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}

const slideStyle = {
  height: "200px",
  background: "#4f46e5",
  color: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "24px",
  borderRadius: "8px",
};

export default BasicSlider;
