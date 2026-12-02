/**
 * Icon set — Phosphor Icons (https://phosphoricons.com), MIT licensed.
 * Each icon is imported from its own SSR module so only the icons used are bundled,
 * and they work in both server and client components.
 * Default weight is "duotone" for feature icons; UI glyphs use bold/fill.
 */
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react/dist/lib/types";
import { ArrowCounterClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowCounterClockwise";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon as PArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BabyIcon as PBaby } from "@phosphor-icons/react/dist/ssr/Baby";
import { BirdIcon as PBird } from "@phosphor-icons/react/dist/ssr/Bird";
import { BuildingsIcon as PBuildings } from "@phosphor-icons/react/dist/ssr/Buildings";
import { CaretLeftIcon as PCaretLeft } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon as PCaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { CheckIcon as PCheck } from "@phosphor-icons/react/dist/ssr/Check";
import { CloudRainIcon } from "@phosphor-icons/react/dist/ssr/CloudRain";
import { EyeIcon as PEye } from "@phosphor-icons/react/dist/ssr/Eye";
import { FacebookLogoIcon } from "@phosphor-icons/react/dist/ssr/FacebookLogo";
import { FanIcon as PFan } from "@phosphor-icons/react/dist/ssr/Fan";
import { GridFourIcon } from "@phosphor-icons/react/dist/ssr/GridFour";
import { HandPointingIcon } from "@phosphor-icons/react/dist/ssr/HandPointing";
import { HardHatIcon as PHardHat } from "@phosphor-icons/react/dist/ssr/HardHat";
import { HouseLineIcon } from "@phosphor-icons/react/dist/ssr/HouseLine";
import { InfinityIcon as PInfinity } from "@phosphor-icons/react/dist/ssr/Infinity";
import { InstagramLogoIcon } from "@phosphor-icons/react/dist/ssr/InstagramLogo";
import { LockIcon as PLock } from "@phosphor-icons/react/dist/ssr/Lock";
import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlassPlus";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon as PPhone } from "@phosphor-icons/react/dist/ssr/Phone";
import { PlusIcon as PPlus } from "@phosphor-icons/react/dist/ssr/Plus";
import { RulerIcon as PRuler } from "@phosphor-icons/react/dist/ssr/Ruler";
import { SealCheckIcon as PSealCheck } from "@phosphor-icons/react/dist/ssr/SealCheck";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { SparkleIcon as PSparkle } from "@phosphor-icons/react/dist/ssr/Sparkle";
import { SprayBottleIcon as PSprayBottle } from "@phosphor-icons/react/dist/ssr/SprayBottle";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import { WrenchIcon as PWrench } from "@phosphor-icons/react/dist/ssr/Wrench";
import { XIcon as PX } from "@phosphor-icons/react/dist/ssr/X";
import { YoutubeLogoIcon } from "@phosphor-icons/react/dist/ssr/YoutubeLogo";

export type IconProps = { className?: string; weight?: IconWeight };

function make(I: PhosphorIcon, defaultWeight: IconWeight, name: string) {
  const C = ({ className, weight }: IconProps) => <I className={className} weight={weight ?? defaultWeight} aria-hidden="true" />;
  C.displayName = name;
  return C;
}

/* Feature icons (duotone) */
export const ShieldIcon = /* @__PURE__ */ make(ShieldCheckIcon, "duotone", "ShieldIcon");
export const HomeIcon = /* @__PURE__ */ make(HouseLineIcon, "duotone", "HomeIcon");
export const NoBirdIcon = /* @__PURE__ */ make(PBird, "duotone", "NoBirdIcon");
export const BirdIcon = /* @__PURE__ */ make(PBird, "duotone", "BirdIcon");
export const ToolsIcon = /* @__PURE__ */ make(PWrench, "duotone", "ToolsIcon");
export const EyeIcon = /* @__PURE__ */ make(PEye, "duotone", "EyeIcon");
export const CloudIcon = /* @__PURE__ */ make(CloudRainIcon, "duotone", "CloudIcon");
export const ClockIcon = /* @__PURE__ */ make(PInfinity, "duotone", "ClockIcon");
export const GridIcon = /* @__PURE__ */ make(GridFourIcon, "duotone", "GridIcon");
export const PinIcon = /* @__PURE__ */ make(MapPinIcon, "duotone", "PinIcon");
export const SprayIcon = /* @__PURE__ */ make(PSprayBottle, "duotone", "SprayIcon");
export const FanIcon = /* @__PURE__ */ make(PFan, "duotone", "FanIcon");
export const BabyIcon = /* @__PURE__ */ make(PBaby, "duotone", "BabyIcon");
export const LockIcon = /* @__PURE__ */ make(PLock, "duotone", "LockIcon");
export const SparkleIcon = /* @__PURE__ */ make(PSparkle, "duotone", "SparkleIcon");
export const BuildingsIcon = /* @__PURE__ */ make(PBuildings, "duotone", "BuildingsIcon");
export const RulerIcon = /* @__PURE__ */ make(PRuler, "duotone", "RulerIcon");
export const HardHatIcon = /* @__PURE__ */ make(PHardHat, "duotone", "HardHatIcon");
export const SealCheckIcon = /* @__PURE__ */ make(PSealCheck, "duotone", "SealCheckIcon");
export const ChatIcon = /* @__PURE__ */ make(ChatCircleDotsIcon, "duotone", "ChatIcon");
export const HandIcon = /* @__PURE__ */ make(HandPointingIcon, "duotone", "HandIcon");
export const ZoomIcon = /* @__PURE__ */ make(MagnifyingGlassPlusIcon, "bold", "ZoomIcon");

/* UI glyphs */
export const ArrowIcon = /* @__PURE__ */ make(ArrowRightIcon, "bold", "ArrowIcon");
export const ArrowUpRightIcon = /* @__PURE__ */ make(PArrowUpRight, "bold", "ArrowUpRightIcon");
export const PlusIcon = /* @__PURE__ */ make(PPlus, "bold", "PlusIcon");
export const CheckIcon = /* @__PURE__ */ make(PCheck, "bold", "CheckIcon");
export const RefreshIcon = /* @__PURE__ */ make(ArrowCounterClockwiseIcon, "bold", "RefreshIcon");
export const CloseIcon = /* @__PURE__ */ make(PX, "bold", "CloseIcon");
export const CaretLeftIcon = /* @__PURE__ */ make(PCaretLeft, "bold", "CaretLeftIcon");
export const CaretRightIcon = /* @__PURE__ */ make(PCaretRight, "bold", "CaretRightIcon");
export const PhoneIcon = /* @__PURE__ */ make(PPhone, "fill", "PhoneIcon");

/* Brand logos */
export const WhatsAppIcon = /* @__PURE__ */ make(WhatsappLogoIcon, "fill", "WhatsAppIcon");
export const FacebookIcon = /* @__PURE__ */ make(FacebookLogoIcon, "fill", "FacebookIcon");
export const InstagramIcon = /* @__PURE__ */ make(InstagramLogoIcon, "bold", "InstagramIcon");
export const YouTubeIcon = /* @__PURE__ */ make(YoutubeLogoIcon, "fill", "YouTubeIcon");
