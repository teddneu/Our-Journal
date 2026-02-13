import { motion } from 'motion/react';
import { LetterCard } from './LetterCard';

interface LetterSectionProps {
  onOpenModal: (title: string, content: string) => void;
}

const letters = [
  {
    id: 'letter1',
    emoji: '💌',
    title: 'Valentine đầu tiên',
    gradient: 'from-pink-400 to-rose-400',
    content: `Gửi Sóc iu của mình, mong là trang web bé bé nì sẽ được làm xong kịp cho Valentine đầu tiên của hai đứa :3 

    \n\Lời đầu tiên, chúc em bé của Teddy có một ngày thật tuyệt vời nhó, dù không thể bên cạnh em trong ngày hôm nay. Bực mìn thật, mình mún ôm em cơ =)) Được ròi hôm nay sẽ là ngày mình kể cho em nghe về những điều mà mình đã hứa với em. 

    \n\Có thể em biết rồi, mình đã để ý em từ đêm ngày diễn ra Chào tân Khoa Thống kê, mình đã đặt hàm đếm từ hôm ấy đến bây giờ, phải hơn 100 ngày có lẻ ròi và mình luôn cảm thấy may mắn vì hôm ấy đã tới. Chắc là bởi vì mình ít khi đi tham dự mấy cái này, mình không thích nơi đông người lắm, nhưng mà cảm ơn Thống kê Pioneers vì đã để mình gặp em, dù lúc ấy mình vẫn chưa rõ cảm xúc trong lòng mình là gì lắm. Mình chỉ biết mình đã nhìn em rất lâu, cũng đã thắc mắc em là ai rất nhiều, oi nhưng mình không dám hỏi anh chị =))) Chưa từng chủ động nên bị hèn vậy á. 

    \n\Dù vậy, khi bắt chuyện với em, mình thực sự đã chuẩn bị tinh thần bị ghost rồi :))) Hmm, mình nghĩ chân thành thôi là không đủ, vì thực sự là thế, nên mình sẵn sàng học hỏi để có thể mang đến cho em tất cả những gì một cô gái mong cầu ở một mối quan hệ lành mạnh. Đôi khi mình có hơi vụng về một chút, em thông cảm cho mình nhé! 

    \n\Vả lại đây cũng hong phải lời tỏ tình chính thức, nên vẫn chỉ là một lời bày tỏ của một người đang theo đuổi em thoi hehe :3 Yêu Sóc lắmmmmmm!

    \n\Tình yêu của mình, Valentine vui vẻ!

    \n\Teddy.
    `,
  },
  {
    id: 'letter2',
    emoji: '💝',
    title: 'Vài điều mình nghĩ',
    gradient: 'from-purple-400 to-pink-400',
    content: `Ôi chào em bé, 

    \n\Đây là một vài điều mình nghĩ…

    \n\Mình đã luôn nghĩ bản thân mình chưa đủ tốt, và có lẽ đến bây giờ mình cũng vẫn nghĩ như vậy. Nhưng cái suy nghĩ đó đã bớt tiêu cực đi rất nhiều ròi, kể từ lúc mình bên em. Trước đây mình luôn nghĩ Words of Affirmation chả có tác dụng gì mấy, như kiểu mấy đứa yêu nhau rồi khen nhau quá đà í =)) (chắc do mình ghen tỵ với tình yêu của họ). Ngày ấy, mình còn nói rằng những lời động viên tinh thần dạng đó là “Đi chợ thì hay ăn quà/ Chồng yêu chồng bảo về nhà đỡ cơm”:))) 

    \n\Nhưng mà có ai yêu vào lại không nhìn ra cái đẹp của người mình yêu đâu em bé nhỉ? Nên em đã nhìn ra những điều tốt ở mình và lựa chọn ở bên động viên mình thì mình cũng vậy. 

    \n\Cho nên, mình thích những lúc em trẻ con một chút, sẽ đòi hỏi, sẽ bướng bỉnh, sẽ hồn nhiên và thoải mái. Chỉ là đừng nghi ngờ tình cảm của mình nhớ, mình iu em lắm ó, nhìu như trái đất lun 😍

    \n\Nhưng mà rồi sẽ có lúc tụi mình cãi nhau, giận dỗi nhau, chán chường,...
    Mình mong rằng tụi mình có thể từ cái yêu nho nhỏ thành thương nhau, cãi nhau thì bình tĩnh rồi giải quyết mà dỗ nhau, giận dỗi thì làm hòa, chán thì đổi cách yêu nhau, được hemmm?

    \n\Đi cùng em, ôm lấy em, yêu em, thương em!

    Teddy.
    `,
  },
];

export function LetterSection({ onOpenModal }: LetterSectionProps) {
  return (
    <section className="mt-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl font-light text-center text-gray-700 mb-8"
      >
        Những Lá Thư
      </motion.h2>
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 max-w-4xl mx-auto">
        {letters.map((letter, index) => (
          <LetterCard
            key={letter.id}
            emoji={letter.emoji}
            title={letter.title}
            gradient={letter.gradient}
            delay={index * 0.1}
            onClick={() => onOpenModal(`${letter.emoji} ${letter.title}`, letter.content)}
          />
        ))}
      </div>
    </section>
  );
}
