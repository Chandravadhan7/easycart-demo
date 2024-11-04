import Icon from "@mdi/react";
import { mdiStar,mdiStarHalfFull } from "@mdi/js";
import "./rating.css"
export default function Rating({rating,maxRating,size}){
      return(<div>
        {new Array(maxRating).fill(0).map((item,index) => {
            const isActive = rating >= index+1;
            const isHalf = rating > index && rating < index + 1;
            const classN = isActive || isHalf?'ratingactive':'rating';
            return(
                <Icon className={classN}  path={isHalf ? mdiStarHalfFull : mdiStar} size= {size} key={index} />
            )
        })}
      </div>)
}