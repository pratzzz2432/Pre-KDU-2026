counts = {}

try:
    f = open("watchlist.csv", "r")
    data = f.read()
    f.close()

    movies = data.split(",")

    for m in movies:
        movie = m.strip()

        if movie in counts:
            counts[movie] += 1
        else:
            counts[movie] = 1

    # convert to list for sorting
    items = list(counts.items())

    # sort by count (highest first)
    items.sort(key=lambda x: x[1], reverse=True)

    print("Top 3 watched movies:")
    for i in range(3):
        print(items[i][0], "=", items[i][1])

except:
    print("File not found.")
