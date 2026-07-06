import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full h-full relative">
      <div className="w-full h-full absolute top-0">
        {/* HERO */}
        <section>
          <div className="w-full aspect-video align-bottom">
            <Image
              src="/hero-image.jpg"
              alt="Hero Image"
              width={1920}
              height={1080}
              className="w-full h-full object-cover object-bottom align-bottom"
              priority
            />
          </div>
        </section>
        {/* ABOUT */}
        <section>
          <div className="container">
            <div className="w-full h-screen flex ">
              <div className="w-5/10 flex items-start mt-20 ">
                <p className="text-xl font-light font-inter tracking-wide text-justify">
                  <span className="text-2xl font-sans tracking-widest">
                    NADI
                  </span>{" "}
                  — это место, где атмосфера говорит сама за себя. Изысканный
                  интерьер, любимые блюда и уют, который хочется разделить с
                  близкими. Мы создаём пространство, где время замедляется, а
                  каждая деталь работает на ваш комфорт. Летняя терраса, живая
                  атмосфера и внимание к каждому гостю — это и есть
                  <span className="text-2xl font-sans tracking-widest">
                    {" "}
                    NADI
                  </span>
                  . Приходите однажды — и у вас появится своё любимое место.
                </p>
              </div>
              <div className="flex items-end justify-end aspect-3/2 w-5/10 mb-10">
                <div>
                  <Image
                    src="/about-image.jpg"
                    alt="About Image"
                    width={400}
                    height={300}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section>
          <div className="container">
            <div className="w-full h-full flex items-center justify-center">
              <div className="flex items-center justify-center aspect-video w-full h-full">
                <Image
                  src="/gallery-image.jpg"
                  alt="Gallery Image"
                  width={1920 / 2}
                  height={1080 / 2}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MENU */}
        <section>
          <div className="w-full h-screen bg-[#B38F6F]">
            <div className="container">
              <div className="w-full h-full">
                <div className="w-5/10 h-full"></div>
                <div className="w-5/10 h-full bg-[#F2F1ED]"></div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
