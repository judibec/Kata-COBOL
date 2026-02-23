from lark import Transformer, v_args

class CobolToPythonTransformer(Transformer):

    def __init__(self):
        self.rules_applied = set()
        self.assigned_variables = set()
        self.used_variables = set()

    def start(self, items):
        return "\n".join(items)

    def statement(self, items):
        return items[0]

    def statements(self, items):
        return "\n".join(items)

    def display_statement(self, items):
        self.rules_applied.add("DISPLAY_TO_PRINT")
        value = items[0]
        return f'print({value})'

    def indent_block(self, code, level=1):
        indentation = "    " * level
        return "\n".join(indentation + line for line in code.split("\n"))

    def move_statement(self, items):
        self.rules_applied.add("MOVE_TO_ASSIGNMENT")
        source = items[0]
        target = items[1]

        self.assigned_variables.add(target.lower())

        return f'{target.lower()} = {source.lower()}'

    def perform_statement(self, items):
        self.rules_applied.add("PERFORM_TO_FUNCTION_CALL")
        func = items[0]
        return f'{func.lower()}()'

    def if_statement(self, items):
        condition = items[0]
        true_block = self.indent_block(items[1])

        if len(items) == 3:
            false_block = self.indent_block(items[2][0])
            self.rules_applied.add("IF_ELSE_CONVERSION")
            return f"if {condition}:\n{true_block}\nelse:\n{false_block}"
        else:
            self.rules_applied.add("IF_CONVERSION")
            return f"if {condition}:\n{true_block}"

    def else_block(self, items):
        return items

    def condition(self, items):
        result = items[0]

        i = 1
        while i < len(items):
            op = items[i].lower()
            right = items[i + 1]
            result = f"{result} {op} {right}"
            i += 2

        return result

    def simple_condition(self, items):
        left = items[0].lower()
        operator = items[1]
        right = items[2]

        self.used_variables.add(left)

        return f"{left} {operator} {right}"

    def LOGIC_OP(self, token):
        return str(token)

    def value(self, items):
        return items[0]

    def COMPARATOR(self, token):
        return str(token)

    def NAME(self, token):
        return str(token)

    def STRING(self, token):
        return str(token)

    def NUMBER(self, token):
        return str(token)