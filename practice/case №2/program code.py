def calculate_elements(arr, B):
    count = 0
    product = 1
    
    for num in arr:
        if num > B:
            count += 1
            product *= num
    
    if count > 0:
        print(f"Number of elements greater than {B}: {count}")
        print(f"Their product: {product}")
    else:
        print(f"No elements greater than {B}")

# Пример использования
N = int(input("Enter the size of the array N: "))
B = int(input("Enter the number B: "))
A = []

print("Enter the array elements:")
for i in range(N):
    A.append(int(input(f"A[{i}]: ")))

calculate_elements(A, B)