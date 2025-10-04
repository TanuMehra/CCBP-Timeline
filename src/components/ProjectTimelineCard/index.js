import {AiFillCalendar} from 'react-icons/ai'
import './index.css'

const ProjectTimelineCard = props => {
  const {details} = props
  const {projectTitle, description, imageUrl, duration, projectUrl} = details
  return (
    <div>
      <img className="img" alt="project" src={imageUrl} />
      <div className="flex-item">
        <h1>{projectTitle}</h1>
        <div className="duration">
          <AiFillCalendar />
          <p>{duration}</p>
        </div>
      </div>

      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noreferrer">
        Visit
      </a>
    </div>
  )
}

export default ProjectTimelineCard
