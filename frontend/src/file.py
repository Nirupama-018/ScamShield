import os

directory = "."
output_file = "code_dump.txt"

blacklist = {"node_modules", ".git", "dist", "build", "__pycache__"}
valid_extensions = (".ts", ".tsx")

with open(output_file, "w", encoding="utf-8") as outfile:
    for root, dirs, files in os.walk(directory):
        dirs[:] = [d for d in dirs if d not in blacklist]

        for file in files:
            if not file.endswith(valid_extensions):
                continue

            file_path = os.path.join(root, file)

            try:
                with open(file_path, "r", encoding="utf-8", errors="ignore") as infile:
                    # Write file path
                    outfile.write(f"{file_path}\n")
                    
                    # Write file content
                    outfile.write(infile.read())
                    
                    # Add spacing between files
                    outfile.write("\n\n")

            except Exception as e:
                print(f"Skipping {file_path}: {e}")

print("Done.")
