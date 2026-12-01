import { Link } from "react-router-dom";
import Icon from "./Icon";
import { dateParts } from "../utils/date";

export default function EventRow({ event, onSelect, to }) {
  const date = dateParts(event.date);

  const content = (
    <>
      <span className="event-date">
        <span className="m">{date.month}</span>
        <span className="d">{date.day}</span>
        <span className="w">{date.weekday.slice(0, 3)}</span>
      </span>
      <span className="event-body">
        <span className="event-title">{event.title}</span>
        <span className="event-meta">
          <span>
            <Icon name="clock" size={12} /> {event.time}
            {event.endTime ? ` – ${event.endTime}` : ""}
          </span>
          <span>
            <Icon name="pin" size={12} /> {event.location}
          </span>
        </span>
        <span className="event-desc">{event.description}</span>
      </span>
      <span className={`chip tone ${event.tone} event-tag`}>{event.tag}</span>
      <span className="event-arrow">
        <Icon name="arrow" size={15} />
      </span>
    </>
  );

  if (to) {
    return (
      <Link className="event-row" to={to}>
        {content}
      </Link>
    );
  }

  return (
    <button className="event-row" onClick={() => onSelect?.(event)} type="button">
      {content}
    </button>
  );
}
