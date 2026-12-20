from pwdlib import PasswordHash
password_hash = PasswordHash.recommended()
password = 'hello123'

hashed_password = password_hash.hash(password)

print("Original Password: ", password)
print("Hashed Password: ", hashed_password)

result = password_hash.verify(password, hashed_password)

print("Password verification: ",result)