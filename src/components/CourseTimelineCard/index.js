import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {details} = props
  const {courseTitle, description, duration, tagsList} = details
  return (
    <div>
      <div className="flex-item">
        <h1>{courseTitle}</h1>
        <div className="duration">
          <AiFillClockCircle />
          <p>{duration}</p>
        </div>
      </div>

      <p>{description}</p>
      <div className="list-items">
        {tagsList.map(each => (
          <p className="items">{each.name}</p>
        ))}
      </div>
    </div>
  )
}

export default CourseTimelineCard
