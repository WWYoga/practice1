def sum_and_count_positives(A):
    sum_pos = 0
    count_pos = 0
    
    for num in A:
        if num > 0:
            sum_pos += num
            count_pos += 1
    
    print(f"Sum of positive elements: {sum_pos}, count: {count_pos}")

# Тестовые примеры (охватывают разные случаи)
A1 = [1, -2, 3, 4, -5, 6]  # Есть положительные и отрицательные
sum_and_count_positives(A1)

A2 = [-1, -2, -3]  # Нет положительных
sum_and_count_positives(A2)

A3 = [5, 10, 15]  # Все элементы положительные
sum_and_count_positives(A3)

A4 = []  # Пустой массив
sum_and_count_positives(A4)

#Описание объектных моделей кода:
   #Данный код представляет собой функцию sum_and_count_positives, которая анализирует массив чисел и вычисляет:
      #Сумму положительных элементов (sum_pos).
      #Количество положительных элементов (count_pos).
   #Функция выводит результат в формате:
      #"Sum of positive elements: {sum_pos}, count: {count_pos}".