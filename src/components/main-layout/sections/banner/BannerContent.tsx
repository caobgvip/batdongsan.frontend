import { cn } from '../../utils/classname';

type BannerContentsProps = {
  heading: string;
  supHeading?: string;
  description?: string;
  headingClassName?: string;
  supHeadingClassName?: string;
  descriptionClassName?: string;
  sizeBannerClassName?: string;
};

const BannerContents = ({
  heading,
  supHeading,
  description,
  headingClassName,
  supHeadingClassName,
  descriptionClassName,
  sizeBannerClassName,
}: BannerContentsProps) => {
  return (
    <section
      className={cn(
        'relative md:max-h-[431.5px] lg:pb-[18%]',
        sizeBannerClassName,
      )}
    >
      <div className='h-full w-full px-3 pt-[184px]'>
        <div className='mx-auto flex h-full flex-col items-center justify-center'>
          <h1
            className={cn(
              'font-playfair text-center text-[36px] font-bold text-white md:text-[48px] md:leading-[50px] lg:text-[64px] lg:leading-[76.8px]',
              headingClassName,
            )}
          >
            {heading}
          </h1>
          <h1
            className={cn(
              'font-playfair pb-6 text-center text-[36px] leading-[76.8px] font-bold text-[#EEB537] italic md:text-[48px] lg:text-[64px]',
              supHeadingClassName,
            )}
          >
            {supHeading || ''}
          </h1>
          <p
            className={cn(
              'font-inter h-[144px] w-full text-center text-[16px] leading-[28.8px] font-normal text-white md:w-[576px] lg:h-[87px] lg:w-[694px] lg:text-[18px]',
              descriptionClassName,
            )}
          >
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BannerContents;
