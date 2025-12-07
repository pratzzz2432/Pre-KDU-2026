genres = []
unique_genres = set()
count_map = {}

print("Enter 10 movie genres:")

for i in range(10):
    g = input("Genre " + str(i+1) + ": ")
    genres.append(g)
    unique_genres.add(g)

    if g in count_map:
        count_map[g] += 1
    else:
        count_map[g] = 1

print("List:", genres)
print("Set:", unique_genres)
print("Dictionary:", count_map)
