## open book.csv

import csv

with open('book.csv', 'r') as f:
    reader = csv.reader(f)
    for row in reader:
        # remove "" from row and split on ; to get a list
        row = row[0].split(';')
        if len(row) == 18:
            # if one of the champs is empty, replace it with NULL
            for i in range(len(row)):
                if row[i] == '':
                    row[i] = 'NULL'
                
                 # create sql insert statement for the following db : id, isbn, title, author, other-author, editor, edition_year, paging, format, agency, bar_code, type, section, cote, rented, for, by, rented_on, available_on
            sql = f"INSERT INTO books (isbn, title, author, other_author, editor, edition_year, paging, format, agency, bar_code, type, section, cote) VALUES ('{row[0]}', {row[1]}, {row[2]}, {row[3]}, {row[4]}, {row[5]}, {row[6]}, {row[7]}, {row[8]}, {row[9]}, {row[10]}, {row[11]}, {row[12]});"
            # create a file with the sql statements
            with open('book.sql', 'a') as f:
                f.write(sql + '\n')
