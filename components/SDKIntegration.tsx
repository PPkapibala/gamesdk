
import React from 'react';
import { 
  Download, 
  Monitor, 
  Smartphone, 
  FileCode, 
  Settings, 
  Terminal, 
  ShieldAlert,
  ArrowRight,
  Info,
  CheckCircle2,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

const SDKIntegration: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. 接入方式 */}
      <section className="space-y-6">
        <h3 className="text-xl font-bold text-slate-800 border-b border-gray-100 pb-4">接入方式</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Android Card */}
          <div className="group flex flex-col items-center">
            <div className="w-full bg-white border border-gray-100 rounded-2xl p-10 flex flex-col items-center justify-center space-y-6 shadow-sm group-hover:shadow-md transition-all group-hover:border-indigo-100 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-14 h-14 text-indigo-500 fill-current" xmlns="http://www.w3.org/2000/svg">
                   <path d="M17.523 15.3414C17.0605 15.3414 16.6914 14.9723 16.6914 14.5098C16.6914 14.0473 17.0605 13.6782 17.523 13.6782C17.9855 13.6782 18.3546 14.0473 18.3546 14.5098C18.3546 14.9723 17.9855 15.3414 17.523 15.3414ZM6.47705 15.3414C6.01455 15.3414 5.64545 14.9723 5.64545 14.5098C5.64545 14.0473 6.01455 13.6782 6.47705 13.6782C6.93955 13.6782 7.30865 14.0473 7.30865 14.5098C7.30865 14.9723 6.93955 15.3414 6.47705 15.3414ZM17.9234 10.5186L19.7828 7.30055C19.9246 7.05432 19.8398 6.74045 19.5936 6.59864C19.3474 6.45682 19.0335 6.54164 18.8917 6.78786L17.0091 10.0468C15.5482 9.38318 13.8828 9.00909 12.0001 9.00909C10.1174 9.00909 8.452 9.38318 6.99105 10.0468L5.10845 6.78786C4.96664 6.54164 4.65277 6.45682 4.40655 6.59864C4.16032 6.74045 4.0755 7.05432 4.21732 7.30055L6.07673 10.5186C3.30514 12.0911 1.45423 14.9391 1.36377 18.2373H22.6365C22.546 14.9391 20.6951 12.0911 17.9234 10.5186Z"/>
                 </svg>
               </div>
               <span className="text-2xl font-bold text-slate-700">Android</span>
            </div>
            <button className="mt-6 w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
              开始接入
            </button>
          </div>

          {/* IOS Card */}
          <div className="group flex flex-col items-center">
            <div className="w-full bg-white border border-gray-100 rounded-2xl p-10 flex flex-col items-center justify-center space-y-6 shadow-sm group-hover:shadow-md transition-all group-hover:border-indigo-100 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
               <div className="w-24 h-24 bg-slate-50 rounded-2xl flex items-center justify-center">
                 <svg viewBox="0 0 24 24" className="w-14 h-14 text-slate-800 fill-current" xmlns="http://www.w3.org/2000/svg">
                   <path d="M17.05 20.28c-.96.95-2.15 1.55-3.38 1.63-1.12.08-2.07-.36-3.23-.36s-2.22.46-3.22.36c-1.25-.11-2.4-.76-3.34-1.74-2.11-2.23-2.11-6.19 0-8.41.93-.97 2.1-1.61 3.33-1.69 1.09-.07 2.13.38 3.23.38 1.11 0 2.05-.48 3.22-.38 1.2.1 2.3.73 3.2 1.68-.42.45-.73.96-.91 1.51-.18.55-.23 1.12-.13 1.68.1.56.32 1.09.65 1.55.33.46.75.84 1.25 1.12-.18.66-.46 1.27-.85 1.83-.39.56-.88 1.05-1.45 1.45zM12.03 7.25c-.1.01-.2 0-.29-.03.01-.1.04-.2.1-.29.56-.76.84-1.7.77-2.65-.04-.51-.18-1-.41-1.45.98.11 1.88.59 2.53 1.34.65.75.95 1.72.85 2.69-.07.6-.28 1.17-.61 1.67-.34.5-.78.91-1.3 1.21-.51.3-1.09.48-1.69.51h-.05z"/>
                 </svg>
               </div>
               <span className="text-2xl font-bold text-slate-700">IOS</span>
            </div>
            <button className="mt-6 w-full py-3.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-95 transition-all">
              开始接入
            </button>
          </div>
        </div>
      </section>

      {/* 2. 配置文件 */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">2</div>
          <h3 className="text-xl font-bold text-slate-800">配置文件</h3>
        </div>
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <p className="text-slate-600 leading-relaxed">
              将下载的配置文件 <code className="px-1.5 py-0.5 bg-indigo-100 text-indigo-700 rounded font-mono text-sm">msConfig.json</code> 放入工程目录下的 <code className="px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded font-mono text-sm">assets\msld\config</code> 目录下。
            </p>
            <div className="flex items-center space-x-2 text-indigo-500 text-sm font-medium">
              <Info size={16} />
              <span>此文件包含了 SDK 运行所需的基础参数配置</span>
            </div>
          </div>
          
          {/* Mockup of the UI shown in the screenshot */}
          <div className="w-full md:w-[420px] bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden scale-95 md:scale-100 origin-center transition-transform hover:scale-[1.02]">
            <div className="p-3 border-b border-gray-50 bg-slate-50/50 flex items-center space-x-2">
              <FileCode size={12} className="text-slate-400" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">sdk配置文件</span>
            </div>
            <div className="p-4">
              <div className="p-3 bg-indigo-50/30 rounded-xl border border-indigo-100 flex items-center justify-between gap-3 shadow-inner">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg border border-indigo-100 text-indigo-500 shadow-sm">
                    <FileCode size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-700 truncate leading-tight">msConfig.json</p>
                    <p className="text-[9px] text-slate-400 truncate leading-tight mt-0.5">包含当前应用的所有接入配置参数与安全令牌</p>
                  </div>
                </div>
                <div className="flex-shrink-0 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-[10px] font-bold flex items-center space-x-1 whitespace-nowrap shadow-sm">
                  <Download size={12} />
                  <span>下载msConfig.json</span>
                </div>
              </div>
              <div className="mt-3 flex flex-col items-center space-y-2">
                 <span className="text-[9px] text-slate-300 italic">参考：游戏管理 &gt; 查看详情 &gt; 应用参数与秘钥</span>
                 <p className="text-xs text-indigo-500 font-semibold bg-indigo-50 px-3 py-1 rounded-full border border-ind">
                    请前往对应游戏管理下载配置文件
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 配置开发环境 */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">3</div>
          <h3 className="text-xl font-bold text-slate-800">配置开发环境</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 flex items-start space-x-4 shadow-sm">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Monitor size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Android Studio</h4>
              <p className="text-sm text-slate-500">建议该IDE的版本为 <span className="text-indigo-600 font-bold">3.5</span> 及以上版本</p>
            </div>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 flex items-start space-x-4 shadow-sm">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
              <Settings size={24} />
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Gradle 版本</h4>
              <p className="text-sm text-slate-500">gradle版本建议使用 <span className="text-amber-600 font-bold">4.6</span> 版本</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 导入 SDK 资源到工程 */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">4</div>
          <h3 className="text-xl font-bold text-slate-800">导入 SDK 资源到工程</h3>
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-50/50 border-b border-gray-100">
            <p className="text-slate-600">
              在项目工程下，新建一个 module，名称可以为 <code className="font-bold text-indigo-600">MSSDK</code>。并按照下图所示，将 <code className="font-bold">aar</code> 和 <code className="font-bold">msConfig.json</code> 拷贝到相应目录。
            </p>
          </div>
          <div className="p-8 bg-gray-50/30 flex flex-col items-center">
            {/* The Visual Mockup representing the screenshot in the prompt */}
            <div className="w-full max-w-4xl bg-[#f0f0f0] rounded-lg border border-gray-300 shadow-2xl overflow-hidden flex h-[460px]">
               {/* Sidebar (Project Tree) */}
               <div className="w-64 bg-white border-r border-gray-300 flex flex-col overflow-hidden">
                  <div className="px-3 py-1.5 bg-[#e8e8e8] border-b border-gray-300 flex items-center justify-between">
                     <div className="flex items-center space-x-2">
                        <ChevronDown size={14} className="text-gray-500"/>
                        <span className="text-[11px] font-bold text-gray-700">Project</span>
                     </div>
                     <Settings size={12} className="text-gray-400"/>
                  </div>
                  <div className="p-2 text-[11px] font-mono text-slate-700 space-y-1 overflow-y-auto">
                     <div className="flex items-center text-blue-600 bg-blue-50 px-1 py-0.5 rounded -mx-1 border border-blue-100">
                        <ChevronDown size={14} className="mr-1"/> ms-sdk-android-demo-1.0.0
                     </div>
                     <div className="ml-4 flex items-center text-gray-400"><ChevronRight size={14} className="mr-1"/> .gradle</div>
                     <div className="ml-4 flex items-center text-gray-400"><ChevronRight size={14} className="mr-1"/> .idea</div>
                     <div className="ml-4 flex items-center text-gray-400"><ChevronRight size={14} className="mr-1"/> app</div>
                     <div className="ml-4 flex items-center text-gray-400"><ChevronRight size={14} className="mr-1"/> gradle</div>
                     <div className="ml-4 flex items-center font-bold text-slate-800">
                        <ChevronDown size={14} className="mr-1 text-slate-500"/> mssdk
                     </div>
                     <div className="ml-8 flex items-center text-gray-400"><ChevronRight size={14} className="mr-1"/> build</div>
                     <div className="ml-8">
                        <div className="flex items-center font-bold"><ChevronDown size={14} className="mr-1 text-slate-500"/> libs</div>
                        <div className="ml-5 mt-0.5 space-y-1">
                           <div className="flex items-center space-x-1 opacity-50"><FileCode size={11}/> <span>dlog-1.0.0.aar</span></div>
                           <div className="flex items-center space-x-1 opacity-50"><FileCode size={11}/> <span>ledou-login-1.0.0.aar</span></div>
                           <div className="flex items-center space-x-1 opacity-50"><FileCode size={11}/> <span>ledou-payment-1.0.0.aar</span></div>
                           <div className="flex items-center space-x-1 opacity-50"><FileCode size={11}/> <span>plugin-mb-debug.aar</span></div>
                           <div className="flex items-center space-x-1 bg-amber-50 border border-amber-200 px-1 rounded-sm relative group">
                              <FileCode size={11} className="text-amber-600"/> 
                              <span className="text-amber-800 font-bold">publicSDK-1.4.1.1.aar</span>
                              <div className="absolute -right-5 top-1/2 -translate-y-1/2 text-red-500 font-bold animate-bounce">←</div>
                           </div>
                        </div>
                     </div>
                     <div className="ml-8">
                        <div className="flex items-center font-bold"><ChevronDown size={14} className="mr-1 text-slate-500"/> src</div>
                        <div className="ml-5 mt-0.5 space-y-1">
                           <div className="flex items-center"><ChevronDown size={14} className="mr-1 text-slate-500"/> main</div>
                           <div className="ml-4">
                              <div className="flex items-center"><ChevronDown size={14} className="mr-1 text-slate-500"/> assets</div>
                              <div className="ml-4">
                                 <div className="flex items-center"><ChevronDown size={14} className="mr-1 text-slate-500"/> msld</div>
                                 <div className="ml-4">
                                    <div className="flex items-center font-bold text-indigo-600"><ChevronDown size={14} className="mr-1"/> config</div>
                                    <div className="ml-5 mt-1 flex items-center space-x-1 bg-amber-50 border border-amber-200 px-1 rounded-sm relative">
                                       <FileCode size={11} className="text-amber-600"/> 
                                       <span className="text-amber-800 font-bold">msConfig.json</span>
                                       <div className="absolute -right-5 top-1/2 -translate-y-1/2 text-red-500 font-bold animate-bounce">←</div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               {/* Main Editor */}
               <div className="flex-1 bg-white flex flex-col">
                  <div className="px-4 h-8 bg-[#f3f3f3] border-b border-gray-300 flex items-center">
                     <div className="h-full bg-white px-3 border-t border-x border-gray-300 -mb-[1px] text-[11px] flex items-center space-x-2 font-semibold text-slate-700">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span>app</span>
                        <span className="text-gray-400 ml-1">×</span>
                     </div>
                  </div>
                  <div className="px-4 py-1.5 bg-slate-100 text-[11px] border-b border-gray-200 text-slate-500 font-medium">
                     Configure project in Project Structure dialog.
                  </div>
                  <div className="flex-1 p-4 font-mono text-[12px] leading-relaxed overflow-auto">
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">43</div><div className="pl-4">{'}'}</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">44</div><div className="pl-4 text-slate-700 font-bold">compileOptions {'{'}</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">45</div><div className="pl-8 text-slate-700">sourceCompatibility JavaVersion.<span className="text-pink-600 font-bold">VERSION_1_8</span></div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">46</div><div className="pl-8 text-slate-700">targetCompatibility JavaVersion.<span className="text-pink-600 font-bold">VERSION_1_8</span></div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">47</div><div className="pl-4">{'}'}</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">52</div><div className="text-slate-700 font-bold">dependencies {'{'}</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">53</div><div className="pl-4 text-slate-700">implementation <span className="text-green-600">fileTree(include: ['*.jar'], dir: 'libs')</span></div></div>
                     <div className="flex text-slate-300 opacity-40"><div className="w-8 pr-4 text-right select-none">54</div><div className="pl-4">...</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">62</div><div className="pl-4 text-slate-400 italic">// 引用带有MSSDK aar文件的module</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">63</div><div className="pl-4 text-slate-400 italic">// 注意：在gradle高版本项目中，需要用api进行引用才能读取到libs</div></div>
                     <div className="flex text-indigo-700 bg-indigo-50 border-l-2 border-indigo-500"><div className="w-8 pr-4 text-right select-none">65</div><div className="pl-4 font-bold">api project(<span className="text-amber-600">':mssdk'</span>)</div></div>
                     <div className="flex text-slate-300"><div className="w-8 pr-4 text-right select-none">66</div><div className="text-slate-700 font-bold">{'}'}</div></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gradle 配置 */}
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">5</div>
          <h3 className="text-xl font-bold text-slate-800">Gradle 配置</h3>
        </div>
        <div className="space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-xl">
             <div className="flex items-start">
               <ShieldAlert className="text-amber-500 mr-3 mt-0.5" size={20} />
               <div className="text-sm text-amber-800">
                  <p className="font-bold mb-1">重要备注：</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>在您的工程中必须要依赖 <code className="bg-amber-100 px-1 rounded">support:appcompat-v7</code> 包（版本为28+），SDK的功能才能正常使用。</li>
                    <li className="font-bold text-red-600">SDK 暂不支持 AndroidX，敬请留意。</li>
                  </ul>
               </div>
             </div>
          </div>
          
          <div className="bg-[#1e293b] rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <FileCode size={14} className="text-indigo-400" />
                <span className="text-xs font-mono text-slate-400">build.gradle</span>
              </div>
              <button className="text-[10px] uppercase font-bold text-indigo-400 hover:text-indigo-300 transition-colors">Copy Code</button>
            </div>
            <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto">
              <code className="text-slate-300">
{`android {
    repositories {
        flatDir {
            dirs 'libs'
        }
    }

    compileOptions {
        sourceCompatibility JavaVersion.VERSION_1_8
        targetCompatibility JavaVersion.VERSION_1_8
    }
}

dependencies {
    api fileTree(include: ['*.aar'], dir: 'libs')
    api 'com.android.support:appcompat-v7:28.+'
}`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* 6. 混淆 */}
      <section className="space-y-6 pb-20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">6</div>
          <h3 className="text-xl font-bold text-slate-800">混淆 (Proguard)</h3>
        </div>
        <div className="space-y-4">
          <p className="text-slate-600">如果项目需要混淆，请避免混淆 SDK 资源，在 Proguard 混淆文件中增加以下配置：</p>
          <div className="bg-[#1e293b] rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
             <div className="flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-700">
              <div className="flex items-center space-x-2">
                <Terminal size={14} className="text-indigo-400" />
                <span className="text-xs font-mono text-slate-400">proguard-rules.pro</span>
              </div>
            </div>
            <pre className="p-6 text-sm font-mono leading-relaxed overflow-x-auto">
              <code className="text-indigo-300/80">
{`-keep class com.ms.sdk.** {*;}
-keep class org.aspectj.** {*;}
-keep class com.idsky.lingdo.** {*;}
-keep class com.lingdo.library.** {*;}
-keep class org.codehaus.mojo.animal_sniffer.** {*;}`}
              </code>
            </pre>
          </div>
          <div className="flex items-center justify-center p-8">
             <div className="flex flex-col items-center space-y-2 text-indigo-600">
               <CheckCircle2 size={40} className="animate-bounce" />
               <span className="font-bold">配置完成，现在可以开始集成代码了</span>
             </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default SDKIntegration;
