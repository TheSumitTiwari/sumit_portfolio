import Resume from "./Resume";
import { getAboutInfo } from "@/lib/portfolio";

const ResumePage = () => <Resume aboutInfo={getAboutInfo()} />;

export default ResumePage;
