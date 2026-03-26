import Image from 'next/image';

const BannerImage = () => {
  return (
    <section
      className={
        'l-0 absolute top-0 z-0 min-h-[849px] w-full pb-[18%] lg:aspect-[1941/849]'
      }
    >
      <div className={'absolute top-0 left-0 h-full w-full'}>
        <Image
          src='/images/banner-image/price-banner.png'
          alt='banner'
          className='object-cover'
          fill
        />
      </div>
    </section>
  );
};
export default BannerImage;
