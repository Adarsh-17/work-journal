interface DateNavigatorProps {
  currentDate: Date;
  onDateChange: (newDate: Date) => void;
}

export default function DateNavigator({ currentDate, onDateChange }: DateNavigatorProps) {
  const shiftDate = (days: number): void => {
    const nextDate = new Date(currentDate);
    nextDate.setDate(nextDate.getDate() + days);
    onDateChange(nextDate);
  };

  const formattedDate = currentDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const isToday = currentDate.toDateString() === new Date().toDateString();

  return (
    <div>
      <button
        type="button"
        onClick={() => shiftDate(-1)}
        aria-label="Previous day"
      >
        -1 Day
      </button>

      <div>
        {isToday?  <h2>Today</h2> : <h2>{formattedDate}</h2> }
      </div>

      <button
        type="button"
        onClick={() => shiftDate(1)}
        aria-label="Next day"
      >
        +1 Day
      </button>
    </div>
  );
}
