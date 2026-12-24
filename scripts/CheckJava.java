import java.io.*;
import java.lang.reflect.InvocationTargetException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;
import javax.tools.*;

/** scripts/check-java.ts가 부른다. 표준 입력의 코드마다 컴파일하고 검사를 돌려 결과를 한 줄씩 적는다 */
public class CheckJava {
    static final Base64.Encoder B64 = Base64.getEncoder();

    public static void main(String[] a) throws Exception {
        String input = new String(System.in.readAllBytes(), StandardCharsets.UTF_8);
        JavaCompiler compiler = ToolProvider.getSystemJavaCompiler();
        StandardJavaFileManager std = compiler.getStandardFileManager(null, Locale.ENGLISH, StandardCharsets.UTF_8);
        for (String job : input.split("\u0001")) {
            String[] parts = job.split("\u0002");
            StringBuilder tests = new StringBuilder("import java.util.*;\npublic class Check__ {\n");
            for (int i = 2; i < parts.length; i++)
                tests.append("public static Object t").append(i - 2).append("() throws Throwable {").append(parts[i]).append("}\n");
            tests.append("}");
            Map<String, ByteArrayOutputStream> classes = new HashMap<>();
            JavaFileManager files = new ForwardingJavaFileManager<JavaFileManager>(std) {
                @Override
                public JavaFileObject getJavaFileForOutput(Location l, String name, JavaFileObject.Kind kind, FileObject from) {
                    return new SimpleJavaFileObject(URI.create("mem:///" + name + ".class"), kind) {
                        @Override
                        public OutputStream openOutputStream() {
                            ByteArrayOutputStream out = new ByteArrayOutputStream();
                            classes.put(name, out);
                            return out;
                        }
                    };
                }
            };
            DiagnosticCollector<JavaFileObject> errors = new DiagnosticCollector<>();
            boolean ok = compiler.getTask(null, files, errors, List.of("-proc:none"), null,
                    List.of(source(parts[0], parts[1]), source("Check__", tests.toString()))).call();
            if (!ok) {
                var first = errors.getDiagnostics().stream().filter(d -> d.getKind() == Diagnostic.Kind.ERROR).findFirst().orElseThrow();
                System.out.println("C " + encode(first.getLineNumber() + ": " + first.getMessage(Locale.ENGLISH)));
                continue;
            }
            ClassLoader loader = new ClassLoader() {
                @Override
                protected Class<?> findClass(String name) throws ClassNotFoundException {
                    if (!classes.containsKey(name)) throw new ClassNotFoundException(name);
                    byte[] b = classes.get(name).toByteArray();
                    return defineClass(name, b, 0, b.length);
                }
            };
            Class<?> check = loader.loadClass("Check__");
            StringJoiner line = new StringJoiner(" ", "R ", "");
            for (int i = 2; i < parts.length; i++) {
                String value;
                try {
                    value = String.valueOf(check.getMethod("t" + (i - 2)).invoke(null));
                } catch (InvocationTargetException e) {
                    value = e.getCause().getClass().getSimpleName() + ": " + e.getCause().getMessage();
                }
                line.add(encode(value));
            }
            System.out.println(line);
        }
    }

    static String encode(String s) {
        return B64.encodeToString((s + " ").getBytes(StandardCharsets.UTF_8));
    }

    static JavaFileObject source(String name, String code) {
        return new SimpleJavaFileObject(URI.create("mem:///" + name + ".java"), JavaFileObject.Kind.SOURCE) {
            @Override
            public CharSequence getCharContent(boolean ignore) {
                return code;
            }
        };
    }
}
