import {Chrono} from 'react-chrono'
import ProjectTimelineCard from '../ProjectTimelineCard'
import CourseTimelineCard from '../CourseTimelineCard'

const TimelineView = props => {
  const {timelineItemsList} = props
  const titleList = timelineItemsList.map(each => ({
    title: each.title,
  }))
  return (
    <div className="timeline-container">
      <h1>MY JOURNEY OF CCBP 4.0</h1>
      <div>
        <Chrono items={titleList} mode="VERTICAL_ALTERNATING">
          {timelineItemsList.map(eachItem =>
            eachItem.categoryId === 'PROJECT' ? (
              <ProjectTimelineCard details={eachItem} key={eachItem.key} />
            ) : (
              <CourseTimelineCard details={eachItem} key={eachItem.key} />
            ),
          )}
        </Chrono>
      </div>
    </div>
  )
}
export default TimelineView
