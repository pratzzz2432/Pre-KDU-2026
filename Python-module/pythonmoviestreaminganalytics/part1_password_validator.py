password = input("Enter your password: ")
confirm = input("Re-enter your password: ")

len1 = len(password)
len2 = len(confirm)

print("Length 1:", len1)
print("Length 2:", len2)

same_length = (len1 == len2)
same_strings = (password == confirm)

print("Lengths match:", same_length)
print("Strings match:", same_strings)
