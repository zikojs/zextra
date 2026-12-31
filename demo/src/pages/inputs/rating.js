import { RatingInput } from "zextra/inputs";
import Star from "@zikojs/lucide/Star";

export default function Page(){
    return RatingInput(
        Star(),
        Star(),
        Star(),
        Star(),
        Star()
    ).setValue(0)
}