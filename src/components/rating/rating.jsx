import Icon from "@mdi/react";
import { mdiStar } from "@mdi/js";
import "./rating.css"
export default function Rating({rating,maxRating,size}){
      return(<div>
        {new Array(maxRating).fill(0).map((item,index) => {
            const isActive = rating >= index+1;
            const classN = isActive?'ratingactive':'rating';
            return(
                <Icon className={classN} path={mdiStar} size= {size} key={index} />
            )
        })}
      </div>)
}