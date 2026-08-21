import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../app/store";
import { reschedulePost } from "../features/posts/postsSlice";
import "../styles/calendar.css";

function Calendar() {

    const dispatch = useDispatch<AppDispatch>();

    const scheduledPosts = useSelector(
        (state: RootState) => state.posts.scheduledPosts
    );

    const today = new Date();

    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(
        year,
        month + 1,
        0
    ).getDate();

    const monthName = today.toLocaleString(
        "default",
        {
            month: "long",
        }
    );

    const days = [];

    // Empty cells before the first day
    for (let i = 0; i < firstDay; i++) {

        days.push(
            <div
                key={`empty-${i}`}
                className="calendar-day empty"
            />
        );

    }

    // Calendar days
    for (let day = 1; day <= daysInMonth; day++) {

        const dateString =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const events = scheduledPosts.filter(
            (post) =>
                post.scheduledAt.startsWith(dateString)
        );

        days.push(
            <div
                key={day}
                className="calendar-day"
            >

                <div className="calendar-date">
                    {day}
                </div>

                {events.map((post) => (

                    <div
                        key={post.id}
                        className="calendar-event"
                        onClick={() => {

                            const currentDate =
                                new Date(post.scheduledAt);

                            const formattedDate =
                                `${currentDate.getFullYear()}-${String(
                                    currentDate.getMonth() + 1
                                ).padStart(2, "0")}-${String(
                                    currentDate.getDate()
                                ).padStart(2, "0")}T${String(
                                    currentDate.getHours()
                                ).padStart(2, "0")}:${String(
                                    currentDate.getMinutes()
                                ).padStart(2, "0")}`;

                            const newDate = window.prompt(
                                "Enter new date and time (YYYY-MM-DDTHH:MM):",
                                formattedDate
                            );

                            if (!newDate) {
                                return;
                            }

                            dispatch(
                                reschedulePost({
                                    id: post.id,
                                    scheduledAt: newDate,
                                })
                            );

                        }}
                    >

                        {post.text || "Image Post"}

                    </div>

                ))}

            </div>
        );
    }

    return (

        <div className="card shadow-lg border-0 rounded-4">

            <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                    📅 {monthName} {year}
                </h3>

                <div className="calendar-grid">

                    {[
                        "Sun",
                        "Mon",
                        "Tue",
                        "Wed",
                        "Thu",
                        "Fri",
                        "Sat",
                    ].map((day) => (

                        <div
                            key={day}
                            className="calendar-header"
                        >
                            {day}
                        </div>

                    ))}

                    {days}

                </div>

            </div>

        </div>

    );
}

export default Calendar;