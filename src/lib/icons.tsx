/**
 * The site's icons, drawn with Microsoft's Fluent System Icons (MIT), the Windows 11 style.
 * vite.config.ts points "lucide-react" here, so existing imports keep working.
 */
import { forwardRef, type SVGProps } from "react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import AlertCircleSvg from "@/assets/fluent/error_circle_24_regular.svg?raw";
import ArrowLeftSvg from "@/assets/fluent/arrow_left_24_regular.svg?raw";
import ArrowRightSvg from "@/assets/fluent/arrow_right_24_regular.svg?raw";
import ArrowUpRightSvg from "@/assets/fluent/arrow_up_right_24_regular.svg?raw";
import AwardSvg from "@/assets/fluent/ribbon_24_regular.svg?raw";
import BarChart3Svg from "@/assets/fluent/data_bar_vertical_24_regular.svg?raw";
import BriefcaseSvg from "@/assets/fluent/briefcase_24_regular.svg?raw";
import BrushSvg from "@/assets/fluent/paint_brush_24_regular.svg?raw";
import CalendarSvg from "@/assets/fluent/calendar_24_regular.svg?raw";
import CalendarDaysSvg from "@/assets/fluent/calendar_ltr_24_regular.svg?raw";
import CheckSvg from "@/assets/fluent/checkmark_24_regular.svg?raw";
import CheckCircleSvg from "@/assets/fluent/checkmark_circle_24_regular.svg?raw";
import CheckCircle2Svg from "@/assets/fluent/checkmark_circle_24_regular.svg?raw";
import ChevronDownSvg from "@/assets/fluent/chevron_down_24_regular.svg?raw";
import ChevronLeftSvg from "@/assets/fluent/chevron_left_24_regular.svg?raw";
import ChevronRightSvg from "@/assets/fluent/chevron_right_24_regular.svg?raw";
import ChevronUpSvg from "@/assets/fluent/chevron_up_24_regular.svg?raw";
import CircleSvg from "@/assets/fluent/circle_24_regular.svg?raw";
import ClockSvg from "@/assets/fluent/clock_24_regular.svg?raw";
import Clock3Svg from "@/assets/fluent/clock_24_regular.svg?raw";
import CloudSvg from "@/assets/fluent/cloud_24_regular.svg?raw";
import CodeSvg from "@/assets/fluent/code_24_regular.svg?raw";
import Code2Svg from "@/assets/fluent/code_24_regular.svg?raw";
import CpuSvg from "@/assets/fluent/developer_board_24_regular.svg?raw";
import DotSvg from "@/assets/fluent/circle_small_24_regular.svg?raw";
import DownloadSvg from "@/assets/fluent/arrow_download_24_regular.svg?raw";
import ExternalLinkSvg from "@/assets/fluent/open_24_regular.svg?raw";
import EyeSvg from "@/assets/fluent/eye_24_regular.svg?raw";
import EyeOffSvg from "@/assets/fluent/eye_off_24_regular.svg?raw";
import FileTextSvg from "@/assets/fluent/document_text_24_regular.svg?raw";
import FilmSvg from "@/assets/fluent/filmstrip_24_regular.svg?raw";
import FolderSvg from "@/assets/fluent/folder_24_regular.svg?raw";
import GlobeSvg from "@/assets/fluent/globe_24_regular.svg?raw";
import GraduationCapSvg from "@/assets/fluent/hat_graduation_24_regular.svg?raw";
import GripVerticalSvg from "@/assets/fluent/re_order_dots_vertical_24_regular.svg?raw";
import HeartSvg from "@/assets/fluent/heart_24_regular.svg?raw";
import HelpCircleSvg from "@/assets/fluent/question_circle_24_regular.svg?raw";
import HomeSvg from "@/assets/fluent/home_24_regular.svg?raw";
import LaptopSvg from "@/assets/fluent/laptop_24_regular.svg?raw";
import LayoutGridSvg from "@/assets/fluent/grid_24_regular.svg?raw";
import LightbulbSvg from "@/assets/fluent/lightbulb_24_regular.svg?raw";
import Loader2Svg from "@/assets/fluent/spinner_ios_20_regular.svg?raw";
import LockSvg from "@/assets/fluent/lock_closed_24_regular.svg?raw";
import MailSvg from "@/assets/fluent/mail_24_regular.svg?raw";
import MapPinSvg from "@/assets/fluent/location_24_regular.svg?raw";
import MenuSvg from "@/assets/fluent/navigation_24_regular.svg?raw";
import MessageCircleSvg from "@/assets/fluent/chat_24_regular.svg?raw";
import MinusSvg from "@/assets/fluent/subtract_24_regular.svg?raw";
import MoreHorizontalSvg from "@/assets/fluent/more_horizontal_24_regular.svg?raw";
import PanelLeftSvg from "@/assets/fluent/panel_left_24_regular.svg?raw";
import PauseSvg from "@/assets/fluent/pause_24_regular.svg?raw";
import PhoneSvg from "@/assets/fluent/call_24_regular.svg?raw";
import PlaySvg from "@/assets/fluent/play_24_regular.svg?raw";
import PlayCircleSvg from "@/assets/fluent/play_circle_24_regular.svg?raw";
import RefreshCwSvg from "@/assets/fluent/arrow_sync_24_regular.svg?raw";
import SearchSvg from "@/assets/fluent/search_24_regular.svg?raw";
import SendSvg from "@/assets/fluent/send_24_regular.svg?raw";
import ServerSvg from "@/assets/fluent/server_24_regular.svg?raw";
import SettingsSvg from "@/assets/fluent/settings_24_regular.svg?raw";
import Share2Svg from "@/assets/fluent/share_24_regular.svg?raw";
import ShieldSvg from "@/assets/fluent/shield_24_regular.svg?raw";
import ShieldAlertSvg from "@/assets/fluent/shield_error_24_regular.svg?raw";
import ShieldCheckSvg from "@/assets/fluent/shield_checkmark_24_regular.svg?raw";
import ShoppingCartSvg from "@/assets/fluent/cart_24_regular.svg?raw";
import SmartphoneSvg from "@/assets/fluent/phone_24_regular.svg?raw";
import SquareSvg from "@/assets/fluent/maximize_24_regular.svg?raw";
import StarSvg from "@/assets/fluent/star_24_regular.svg?raw";
import StarFilledSvg from "@/assets/fluent/star_24_filled.svg?raw";
import TimerSvg from "@/assets/fluent/timer_24_regular.svg?raw";
import TvSvg from "@/assets/fluent/tv_24_regular.svg?raw";
import UserSvg from "@/assets/fluent/person_24_regular.svg?raw";
import UsersSvg from "@/assets/fluent/people_24_regular.svg?raw";
import UsersRoundSvg from "@/assets/fluent/people_team_24_regular.svg?raw";
import WrenchSvg from "@/assets/fluent/wrench_24_regular.svg?raw";
import XSvg from "@/assets/fluent/dismiss_24_regular.svg?raw";
import ZapSvg from "@/assets/fluent/flash_24_regular.svg?raw";

type Props = SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string; absoluteStrokeWidth?: boolean };

const make = (raw: string, filled?: string) =>
  forwardRef<SVGSVGElement, Props>(({ size = 24, strokeWidth: _w, absoluteStrokeWidth: _a, className, ...rest }, ref) => {
    // A "fill-..." class asks for the solid version (rating stars)
    const source = filled && className?.includes("fill-") ? filled : raw;
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={source.match(/viewBox="([^"]+)"/)?.[1]}
        fill="currentColor"
        aria-hidden="true"
        className={className}
        {...rest}
        dangerouslySetInnerHTML={{ __html: source.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "").replace(/fill="#212121"/g, "") }}
      />
    );
  });

export const AlertCircle = make(AlertCircleSvg);
export const ArrowLeft = make(ArrowLeftSvg);
export const ArrowRight = make(ArrowRightSvg);
export const ArrowUpRight = make(ArrowUpRightSvg);
export const Award = make(AwardSvg);
export const BarChart3 = make(BarChart3Svg);
export const Briefcase = make(BriefcaseSvg);
export const Brush = make(BrushSvg);
export const Calendar = make(CalendarSvg);
export const CalendarDays = make(CalendarDaysSvg);
export const Check = make(CheckSvg);
export const CheckCircle = make(CheckCircleSvg);
export const CheckCircle2 = make(CheckCircle2Svg);
export const ChevronDown = make(ChevronDownSvg);
export const ChevronLeft = make(ChevronLeftSvg);
export const ChevronRight = make(ChevronRightSvg);
export const ChevronUp = make(ChevronUpSvg);
export const Circle = make(CircleSvg);
export const Clock = make(ClockSvg);
export const Clock3 = make(Clock3Svg);
export const Cloud = make(CloudSvg);
export const Code = make(CodeSvg);
export const Code2 = make(Code2Svg);
export const Cpu = make(CpuSvg);
export const Dot = make(DotSvg);
export const Download = make(DownloadSvg);
export const ExternalLink = make(ExternalLinkSvg);
export const Eye = make(EyeSvg);
export const EyeOff = make(EyeOffSvg);
export const FileText = make(FileTextSvg);
export const Film = make(FilmSvg);
export const Folder = make(FolderSvg);
export const Globe = make(GlobeSvg);
export const GraduationCap = make(GraduationCapSvg);
export const GripVertical = make(GripVerticalSvg);
export const Heart = make(HeartSvg);
export const HelpCircle = make(HelpCircleSvg);
export const Home = make(HomeSvg);
export const Laptop = make(LaptopSvg);
export const LayoutGrid = make(LayoutGridSvg);
export const Lightbulb = make(LightbulbSvg);
export const Loader2 = make(Loader2Svg);
export const Lock = make(LockSvg);
export const Mail = make(MailSvg);
export const MapPin = make(MapPinSvg);
export const Menu = make(MenuSvg);
export const MessageCircle = make(MessageCircleSvg);
export const Minus = make(MinusSvg);
export const MoreHorizontal = make(MoreHorizontalSvg);
export const PanelLeft = make(PanelLeftSvg);
export const Pause = make(PauseSvg);
export const Phone = make(PhoneSvg);
export const Play = make(PlaySvg);
export const PlayCircle = make(PlayCircleSvg);
export const RefreshCw = make(RefreshCwSvg);
export const Search = make(SearchSvg);
export const Send = make(SendSvg);
export const Server = make(ServerSvg);
export const Settings = make(SettingsSvg);
export const Share2 = make(Share2Svg);
export const Shield = make(ShieldSvg);
export const ShieldAlert = make(ShieldAlertSvg);
export const ShieldCheck = make(ShieldCheckSvg);
export const ShoppingCart = make(ShoppingCartSvg);
export const Smartphone = make(SmartphoneSvg);
export const Square = make(SquareSvg);
export const Star = make(StarSvg, StarFilledSvg);
export const Timer = make(TimerSvg);
export const Tv = make(TvSvg);
export const User = make(UserSvg);
export const Users = make(UsersSvg);
export const UsersRound = make(UsersRoundSvg);
export const Wrench = make(WrenchSvg);
export const X = make(XSvg);
export const Zap = make(ZapSvg);

// Brand marks have no Windows version, so they keep their own logos
export const Facebook = FaFacebook;
export const Instagram = FaInstagram;
export const Linkedin = FaLinkedin;
export const ArrowR = ArrowRight;
