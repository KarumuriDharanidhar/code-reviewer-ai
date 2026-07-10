export const templates = {
  cpp: `#include <iostream>
using namespace std;

int main() {

    return 0;
}`,

  c: `#include <stdio.h>

int main() {

    return 0;
}`,

  java: `class Main {
    public static void main(String[] args) {

    }
}`,

  python: `def main():
    pass

if __name__ == "__main__":
    main()`,

  javascript: `function main() {

}

main();`,
};