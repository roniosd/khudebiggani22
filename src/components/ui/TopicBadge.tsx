import { topicLabel, type Topic } from "@/data/content";

const bg: Record<Topic, string> = {
  biology: "bg-topic-biology",
  physics: "bg-topic-physics",
  body: "bg-topic-body",
  robotics: "bg-topic-robotics",
};

type TopicBadgeProps = {
  topic: Topic;
  size?: 16 | 17;
  className?: string;
};

export function TopicBadge({ topic, size = 16, className = "" }: TopicBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-[18.346px] px-[11.925px] py-[3.669px] leading-[1.35] font-medium text-ink ${bg[topic]} ${
        size === 17 ? "text-[17px]" : "text-[16px]"
      } ${className}`}
    >
      {topicLabel[topic]}
    </span>
  );
}
