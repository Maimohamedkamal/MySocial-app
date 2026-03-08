 export const timeSince = (dateString: string) => {
                const now = new Date();
                const postDate = new Date(dateString);
                const seconds = Math.floor(
                  (now.getTime() - postDate.getTime()) / 1000,
                );

                const intervals: [number, string][] = [
                  [31536000, "year"],
                  [2592000, "month"],
                  [86400, "day"],
                  [3600, "hour"],
                  [60, "minute"],
                  [1, "second"],
                ];

                for (const [interval, label] of intervals) {
                  const count = Math.floor(seconds / interval);
                  if (count >= 1) {
                    return `${count} ${label}${count > 1 ? "s" : ""} ago`;
                  }
                }
                return "just now";
              };