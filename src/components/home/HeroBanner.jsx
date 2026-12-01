// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

// Import Swiper styles
import 'swiper/css';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';

import { bannerLists } from '../../utils';
import { Link } from 'react-router-dom';

const colors = [
    "bg-linear-to-r from-slate-900 via-emerald-950 to-slate-900",
    "bg-linear-to-r from-slate-900 via-indigo-950 to-slate-900",
    "bg-linear-to-r from-slate-900 via-amber-950/60 to-slate-900",
];

const HeroBanner = () => {
    return (
        <div className='py-4 rounded-xl'>
            <Swiper
                grabCursor={true}
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
                navigation
                modules={[Pagination, EffectFade, Navigation, Autoplay]}
                pagination={{ clickable: true }}
                scrollbar={{ draggable: true }}
                slidesPerView={1}
            >
                {bannerLists.map((item, i) => (
                    <SwiperSlide key={item.id}>
                        <div className={`carousel-item rounded-xl border border-slate-800/80 sm:h-[500px] h-96 ${colors[i % colors.length]}`}>
                            <div className='flex items-center justify-center h-full'>
                                <div className='hidden lg:flex justify-center w-1/2 p-8'>
                                    <div className='text-center'>
                                        <h3 className='text-2xl text-amber-400/90 font-semibold tracking-wide'>
                                            {item.title}
                                        </h3>
                                        <h1 className='text-5xl text-slate-50 font-bold mt-2'>
                                            {item.subtitle}
                                        </h1>
                                        <p className='text-slate-300 font-medium mt-4 max-w-md mx-auto'>
                                            {item.description}
                                        </p>
                                        <Link
                                            className='mt-6 inline-block bg-brand-accent hover:bg-brand-accent-hover text-slate-950 font-semibold py-2.5 px-7 rounded-md shadow-lg shadow-amber-500/15 transition-colors duration-200'
                                            to="/products"
                                        >
                                            Shop
                                        </Link>
                                    </div>
                                </div>
                                <div className='w-full flex justify-center lg:w-1/2 p-4'>
                                    <img
                                        src={item?.image}
                                        alt={item?.title}
                                        className='max-h-[420px] object-contain drop-shadow-2xl'
                                    />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default HeroBanner;