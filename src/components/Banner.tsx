interface BannerProps {
  isCollapsed?: boolean;
}

export default function Banner({ isCollapsed }: BannerProps) {
  return (
    <div className="w-full h-48 md:h-64 lg:h-80 overflow-hidden relative">
      <img
        src="https://i.imgur.com/e2XTdm7.png"
        alt="Network Pro Banner"
        loading="eager"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
