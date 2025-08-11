import random

def generate_numbers():
    numbers = []
    while True:
        user_input = input("Enter a number (0 to exit): ")
        if user_input == '0':
            break
        try:
            num = int(user_input)
            random_num = random.randint(1, 100)
            numbers.append(random_num)
            print(f"Generated: {random_num}")
        except ValueError:
            print("Please enter an integer!")
    
    if numbers:
        print("All generated numbers except the last one:")
        print(numbers[:-1])
    else:
        print("No numbers were generated.")

generate_numbers()