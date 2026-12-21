import chalk from "chalk";

/**
 * Displays a message in cyan color in the terminal.
 *
 * Useful for printing links,paths or information messages.
 *
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the cyan-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The cyan-colored message if `doReturn` is `true`; otherwise, `undefined`.
 */
export function linksOrInfoC(message: string, doReturn: boolean = false) {
  if (doReturn) {
    return chalk.cyan.bold(message);
  }
  console.log(chalk.cyan.bold(message));
}

/**
 * Displays a message in green color in the terminal.
 *
 * Useful for printing sucess messages.
 *
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the green-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The green-colored message if `doReturn` is `true`; otherwise, `undefined`.
 */
export function sucessC(message: string, doReturn: boolean = false) {
  if (doReturn) {
    return chalk.green.bold("✔ " + message);
  }
  console.log(chalk.green.bold("✔ " + message));
}

/**
 * Displays a message in red color in the terminal.
 *
 * Useful for printing error messages.
 *
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the red-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The red-colored message if `doReturn` is `true`; otherwise, `undefined`.
 */
export function errorC(message: string, doReturn: boolean = false) {
  if (doReturn) {
    return chalk.red.bold("✖ " + message);
  }
  console.error(chalk.red.bold("✖ " + message));
}

/**
 * Displays a message in yellow color in the terminal.
 *
 * Useful for printing alert or warning messages.
 *
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the yellow-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The yellow-colored message if `doReturn` is `true`; otherwise, `undefined`.
 */
export function warningC(message: string, doReturn: boolean = false) {
  if (doReturn) {
    return chalk.yellow.bold("⚠ " + message);
  }
  console.log(chalk.yellow.bold("⚠ " + message));
}

/**
 * Displays a message in grey color in the terminal.
 *
 * Useful for printing less important or informational messages.
 *
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the grey-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The grey-colored message if `doReturn` is `true`; otherwise, `undefined`.
 */
export function greyC(message: string, doReturn: boolean = false) {
  if (doReturn) {
    return chalk.grey(message);
  }
  console.log(chalk.green(message));
}


/**
 * Displays a message in custom color in the terminal.
 *
 * Useful for a flexible messages.
 *
 * @param hex - Color hex value. like #FD9353
 * @param message - The message to display or colorize.
 * @param doReturn - If `true`, returns the custom-colored message instead of printing it.
 *                    Defaults to `false`.
 * @returns The custom-colored message based on hex value if `doReturn` is `true`; otherwise, `undefined`.
 */
export function customColorMessage(
  hex: string,
  message: string,
  doReturn: boolean = false,
) {
  if (doReturn) {
    return chalk.hex(hex).bold(message);
  }
  console.log(chalk.hex(hex).bold(message));
}
