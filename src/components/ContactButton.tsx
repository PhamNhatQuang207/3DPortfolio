import { attentionHandlers } from '../avatarAttention';

export default function ContactButton() {
  return (
    <a
      href="#contact"
      className="btn-cta inline-block whitespace-nowrap rounded-full px-7 py-3 sm:px-9 sm:py-3.5 md:px-11 md:py-4 text-sm md:text-base font-medium cursor-pointer transition-[transform,background-color] duration-200 hover:scale-105 active:scale-95"
      {...attentionHandlers}
    >
      Contact me
    </a>
  );
}
